import { CONFIG, loadScanHistory } from "../../utils/backend";
import { activityDistance, activityRequestKey, withinActivityScope } from "../../utils/activity-state";
import { requestActivities } from "../../activities/discovery";
import { forestMediaUrl, submitForestAction } from "../../activities/forest/api";
import { forestParticipantId } from "../../activities/forest/participant";
import { distanceText, forestOffset, locateForest, type ForestFix } from "../../activities/forest/location";
import { forestUrl } from "../../activities/forest/navigation";
import { rememberForest } from "../../activities/forest/visits";
import { colors, defaultSelection, forestPoints, forestView, parseSnapshot, plantingIssue, shapes, type ForestSnapshot, type Mark, type Selection } from "../../activities/forest/state";
import { ensureMediaAudioOutput } from "../../lib/three-runtime/audio-output";
import { visitorMessage } from "../../utils/report-error";
import { usesSimulatedCamera } from "../../utils/camera-environment";
import { instructions, planeState, sapling, watchHeading, type PlaneController, type PlaneStatus } from "./plane";
import { loadNearby, watchNearby, type ForestActivity, type NearbyItem } from "./nearby";

type Tap = WechatMiniprogram.TouchEvent;
type RequestBody = Record<string, unknown>;
type Entry = { placementId?: string; organizationId?: string; workspaceId?: string; treeId?: string; tab?: string };
type Intent = { key: string; body: RequestBody };
const feedback: Record<string, string> = {
  plant: "记忆树已种下", water: "浇水成功", leaf: "留言已发送", presence: "印记已点亮",
  mark: "印记已保存", invite: "邀请已发出",
  accept: "开始共同照料", decline: "已谢绝邀请", leave: "已结束共同照料",
  remove: "已移除", report: "已举报并隐藏",
};

function blankDraft() {
  return { text: "", typing: false, code: "",
    color: "jade" as Mark["color"], shape: "oval" as Mark["shape"] };
}

function confirmAction(title: string, content: string) {
  return new Promise<boolean>(resolve => wx.showModal({ title, content, confirmText: "确认", confirmColor: "#247957",
    success: r => resolve(r.confirm), fail: () => resolve(false) }));
}

async function discover(entry: Entry) {
  const teams = new Map<string, string>();
  const org = entry.organizationId || CONFIG.organizationId;
  if (org) teams.set(org, "");
  if (!entry.placementId) {
    for (const row of loadScanHistory()) if (row.orgName || !teams.has(row.organizationId))
      teams.set(row.organizationId, row.orgName || "");
  }
  const responses = await Promise.allSettled([...teams].map(async ([id, name]) => {
    const workspace = entry.placementId ? entry.workspaceId || CONFIG.workspaceId : undefined;
    return (await requestActivities(id, workspace))
      .filter(a => a.type === "forest" && (!workspace || a.workspace_id === workspace))
      .map(a => ({ ...a, organizationId: id, display_name: name ? name + " · " + a.display_name : a.display_name }));
  }));
  const activities = responses.flatMap(r => r.status === "fulfilled" ? r.value : []);
  const partial = responses.some(r => r.status === "rejected");
  if (!activities.length && partial) throw new Error("林路暂时无法加载，请检查网络后重试。");
  return { activities, partial };
}

Page({
  data: {
    ...blankDraft(), ...planeState(), cameraActive: false, simulated: usesSimulatedCamera(),
    loading: false, busy: false, problem: "", needsPermission: false, partial: false, loaded: false, playing: "",
    labels: { jade: "青绿", amber: "琥珀", rose: "蔷薇", sky: "天蓝", violet: "紫藤", oval: "圆叶", point: "尖叶", lobed: "裂叶" },
    colors, shapes, colorList: Object.keys(colors), shapeList: Object.keys(shapes),
    names: [] as string[], selected: 0, scope: false, config: {} as ForestActivity["config"],
    nearby: [] as NearbyItem[], nearbyOptions: null as NearbyItem[] | null, nearbyHint: "", gpsUnavailable: false,
    cursor: defaultSelection(), view: null as ReturnType<typeof forestView> | null,
    accuracy: 0, greeted: false,
  },
  _entry: {} as Entry,
  _activities: [] as ForestActivity[],
  _activity: null as ForestActivity | null,
  _snapshot: null as ForestSnapshot | null,
  _fix: null as ForestFix | null,
  _intent: null as Intent | null,
  _visible: false, _epoch: 0,
  _audio: null as WechatMiniprogram.InnerAudioContext | null,
  _audioVersion: 0,
  _compass: null as ReturnType<typeof watchHeading> | null,
  _nearbyWatch: null as ReturnType<typeof watchNearby> | null,
  _nearbyFix: null as ForestFix | null,
  _nearbyDetail: "",
  _snapshotAt: 0,
  _sessionLost: false,
  _timer: null as ReturnType<typeof setInterval> | null,

  onLoad(options: Entry) {
    this._entry = options;
    const cursor = defaultSelection(options.tab === "mine" ? "mine" : "discover");
    if (options.treeId) Object.assign(cursor, { panel: "tree", treeId: options.treeId });
    else if (!options.tab) cursor.panel = "plant";
    this.setData({ cursor });
  },
  onShow() {
    this._visible = true;
    if (this.data.plantedId) this.showPlanted();
    this.syncCamera();
    this.refresh();
    if (this._timer) clearInterval(this._timer);
    let ticks = 0;
    this._timer = setInterval(() => {
      // Being present lasts two minutes, so look for other people more often.
      if (++ticks % 4 && !this.data.view?.me.present) return;
      if (this.data.view && ["tree", "browse", "person"].includes(this.data.cursor.panel)) this.refresh();
    }, 15000);
  },
  onHide() {
    this._visible = false;
    this._snapshotAt = 0;
    this.syncCamera();
    if (this.data.cursor.panel === "plant") {
      this._sessionLost = true;
      this.setData({ phase: "starting", planeMessage: instructions.starting, localTree: false,
        retryPlant: this._intent?.body.action === "plant" });
    }
    ++this._epoch;
    if (this._timer) clearInterval(this._timer);
    this._timer = null;
    this.stopAudio();
    this.setData({ busy: false, loading: false });
  },
  onUnload() {
    this.onHide();
    this._snapshot = this._intent = null;
  },
  async onPullDownRefresh() {
    try { await this.refresh(); } finally { wx.stopPullDownRefresh(); }
  },
  onShareAppMessage(): { title: string; path: string } {
    const activity = this._activity, tree = this.data.view?.current;
    if (!activity) return { title: "用相机在身边种一棵记忆树", path: "/pages/forest/forest" };
    return {
      title: !tree ? `来「${activity.name}」走走，看看大家种下的树` :
        tree.mine ? `我在「${activity.name}」种了一棵记忆树，来留句话吧` : `来看看「${activity.name}」里的这棵记忆树`,
      path: forestUrl(activity.organizationId, activity, tree?.id),
    };
  },
  async refresh() {
    if (!this._visible || this.data.busy || this.data.loading) return;
    const epoch = ++this._epoch;
    const previous = this._activity?.id || this._entry.placementId;
    this.setData({ loading: true, problem: "" });
    try {
      const { activities, partial } = await discover(this._entry);
      if (this._epoch !== epoch) return;
      this._activities = activities;
      const selected = previous ? activities.findIndex(a => a.id === previous) : 0;
      this.setData({ names: activities.map(a => a.display_name), partial, loaded: true, selected: Math.max(selected, 0) });
      if (!activities[selected]) {
        if (previous || this.data.cursor.panel !== "plant") this.clearScope();
        if (previous) throw new Error("这条林路已暂停或不在当前地图，请重新选择活动。");
        return;
      }
      const participant = await forestParticipantId();
      if (epoch !== this._epoch) return;
      this._activity = activities[selected];
      await this.send({ action: "view", placement_id: this._activity.id, participant_id: participant }, epoch);
      // An AR tap opens the detail directly. Never replace a pending write with a read receipt.
      if (epoch === this._epoch) await this.markTreeRead();
    } catch (error) {
      if (this._epoch === epoch) this.showProblem(error);
    } finally {
      if (this._epoch === epoch) this.setData({ loading: false });
    }
  },
  clearScope() {
    this.stopAudio();
    this._nearbyDetail = "";
    this._activity = this._snapshot = this._fix = this._intent = null;
    this.setData({ ...blankDraft(), ...planeState(), cursor: defaultSelection(this.data.cursor.tab), view: null, accuracy: 0, problem: "" });
    this.syncCamera();
  },
  async chooseActivity(e: WechatMiniprogram.PickerChange | Tap) {
    const selected = Number(e.currentTarget.dataset.index ?? (e as WechatMiniprogram.PickerChange).detail.value);
    if (this.data.busy || this.data.loading || !this._activities[selected]) return;
    this.clearScope();
    this._activity = this._activities[selected];
    this.setData({ selected });
    await this.refresh();
  },
  showProblem(error: unknown) {
    const problem = visitorMessage(error, "请求失败，请稍后重试。");
    this.setData({ problem, needsPermission: /权限/.test(problem) });
    wx.showToast({ title: problem, icon: "none", duration: 2600 });
  },
  render(patch: Partial<Selection> = {}) {
    if (!this._snapshot || !this._activity) return;
    const cursor = { ...this.data.cursor, ...patch };
    const points = forestPoints(this._activity, this._snapshot);
    if (cursor.pointId && !points.some(p => p.id === cursor.pointId)) cursor.pointId = "";
    const tree = this._snapshot.trees.find(t => t.id === cursor.treeId);
    if (cursor.treeId && (!tree || !points.some(p => p.id === tree.point_id && p.forest && p.forest.zone !== "forbid"))) {
      Object.assign(cursor, defaultSelection(cursor.tab));
      this.stopAudio();
      this.showProblem(new Error("这棵树暂时无法访问，可能已被迁移或归档。"));
    }
    if (tree && cursor.panel === "plant" &&
      points.find(p => p.id === tree.point_id)?.forest?.zone === "observe") {
      this.stopAudio();
      Object.assign(cursor, { panel: "tree" });
      this.showProblem(new Error("这里已改为观察区，只能查看树上的内容。"));
    }
    const view = forestView(this._activity, this._snapshot, this._fix, cursor, points);
    for (const leaf of view.leaves) if (leaf.media_url) leaf.media_url = forestMediaUrl(leaf.media_url);
    const preview = cursor.panel === "plant" ? { sapling: sapling(view.me) } : {};
    this.setData({ cursor, view, ...preview, scope: this._activity.radius_meters !== null, config: this._activity.config,
      accuracy: this._fix ? Math.ceil(this._fix.accuracy) : 0 });
    this.syncCamera();
    if (this._nearbyFix) this.showNearby();
  },
  syncCamera() {
    const active = this._visible && this.data.cursor.panel === "plant";
    const needHeading = active && !this.data.simulated && !!this.data.view;
    if (needHeading && !this._compass) this._compass = watchHeading();
    if (!needHeading && this._compass) {
      this._compass.stop();
      this._compass = null;
    }
    if (this.data.cameraActive !== active) this.setData({ cameraActive: active });
    const listen = needHeading && this.data.phase !== "starting" && this.data.phase !== "error";
    if (!listen) this.stopNearby();
    else if (!this._nearbyWatch) {
      this.setData({ nearbyHint: "正在定位附近的树…" });
      this._nearbyWatch = watchNearby(fix => {
        const acquired = fix && !this._nearbyFix;
        this._nearbyFix = fix;
        this._fix = fix;
        this.showNearby();
        if (acquired && Date.now() - this._snapshotAt >= 30000) void this.refreshNearby();
      }, async () => {
        // The snapshot stays valid for 30 seconds. Renew it before then, not on every tick.
        if (Date.now() - this._snapshotAt >= 20000) await this.refreshNearby();
      });
    }
  },
  stopNearby() {
    if (!this._nearbyWatch) return;
    this._nearbyWatch.stop();
    this._nearbyWatch = this._nearbyFix = null;
    this.plane()?.setNearby(null);
    this.setData({ nearby: [], nearbyOptions: null, nearbyHint: "", gpsUnavailable: false });
  },
  retryNearby() {
    this.stopNearby();
    this.syncCamera();
  },
  async refreshNearby() {
    const activity = this._activity, watch = this._nearbyWatch, epoch = this._epoch;
    if (!activity || !watch || this.data.loading || this.data.busy || this.data.retryPlant) return;
    // Do not let a background read replace a planting response, a newly
    // chosen activity or a camera that was closed and reopened meanwhile.
    const current = () => this._epoch === epoch && this._nearbyWatch === watch && this._activity === activity;
    try {
      const result = await loadNearby(activity, current);
      if (!current()) return;
      if (!result) {
        this.clearScope();
        this.showProblem(new Error("这条林路已暂停，请重新选择活动。"));
        return;
      }
      this._activity = result.activity;
      this._snapshot = result.snapshot;
      this._snapshotAt = Date.now();
    } catch {
      if (!current()) return;
      this._snapshotAt = 0;
      this.showNearby();
      return;
    }
    this.render();
  },
  showNearby() {
    const fix = this._nearbyFix, activity = this._activity, snapshot = this._snapshot;
    if (!activity || !snapshot || !this._nearbyWatch) return;
    const current = this._snapshotAt > 0 && Date.now() - this._snapshotAt < 30000;
    const items = this.plane()?.setNearby(fix && current ? {
      activity, snapshot, fix, heading: this._compass?.read() ?? null,
      excludeIds: this.data.plantedId ? [this.data.plantedId] : [],
    } : null) ?? [];
    const nearby = items.map(({ treeId, distance }) => {
      const tree = snapshot.trees.find(t => t.id === treeId)!;
      return { treeId, label: distanceText(distance) + " · " + tree.title + " · " + tree.author.code };
    });
    const nearbyHint = !fix ? "允许定位后可看到附近的树" :
      !current ? "正在重新获取附近的树…" :
      !withinActivityScope(activity, fix) ? "进入活动范围后可看到附近的树" :
      nearby.length ? "附近 " + nearby.length + " 棵 · 轻点树查看" : "40 米内暂时没有其他树";
    if (this.data.nearbyHint !== nearbyHint || JSON.stringify(this.data.nearby) !== JSON.stringify(nearby))
      this.setData({ nearby, nearbyHint, gpsUnavailable: !fix });
  },
  onNearbyTree(e: WechatMiniprogram.CustomEvent<{ treeId: string; placementId: string }>) {
    if (e.detail.placementId === this._activity?.id) this.openNearby(e.detail.treeId);
  },
  // A GPS change may reorder the live list while the native picker is open.
  holdNearby() { this.setData({ nearbyOptions: this.data.nearby }); },
  releaseNearby() { this.setData({ nearbyOptions: null }); },
  selectNearby(e: WechatMiniprogram.PickerChange) {
    const item = (this.data.nearbyOptions ?? this.data.nearby)[Number(e.detail.value)];
    this.releaseNearby();
    if (item) this.openNearby(item.treeId);
  },
  openNearby(treeId: string) {
    if (!this._nearbyWatch || !this._nearbyFix || this.data.busy || this.data.retryPlant ||
      Date.now() - this._snapshotAt >= 30000 || !this.data.nearby.some(item => item.treeId === treeId)) return;
    if (!this.data.plantedId && !this.data.localTree && ["placed", "lost"].includes(this.data.phase)) return;
    this._nearbyDetail = treeId;
    this.go({ panel: "tree", treeId, personId: "", pointId: "" });
    void this.markTreeRead();
  },
  plane() {
    return this.selectComponent("#forest-plane") as unknown as PlaneController | null;
  },
  onPlaneStatus(e: WechatMiniprogram.CustomEvent<PlaneStatus>) {
    if (!this.data.cameraActive || this.data.cursor.panel !== "plant") return;
    const { phase, message, simulated } = e.detail;
    if (phase === "error") {
      this._sessionLost = true;
      if (this.data.plantedId) this.showPlanted();
      this.setData({ localTree: false });
    }
    this.setData({ phase, planeMessage: message || instructions[phase], simulated: !!simulated || usesSimulatedCamera() });
    this.syncCamera();
  },
  missPlane(e: WechatMiniprogram.CustomEvent<{ reason: string }>) {
    const title = e.detail.reason === "occupied" ? instructions.occupied : "未找到平面，请靠近并对准地面";
    wx.showToast({ title, icon: "none" });
  },
  lockCenter() {
    if (this.data.phase === "ready" && !this.data.busy) this.plane()?.lockCenter();
  },
  resetPlane() {
    if (this.data.busy || this.data.retryPlant) return;
    this.setData({ problem: "" });
    this.plane()?.reset();
  },
  retryCamera() {
    this.setData({ phase: "starting", planeMessage: instructions.starting, problem: "" });
    this.plane()?.retry();
  },
  keepLocalTree() {
    if (this.data.busy || this.data.retryPlant || this.data.localTree || this.data.plantedId) return;
    if (!this.validPlacement()) return;
    this.setData({ localTree: true, problem: "" });
  },
  validPlacement() {
    const hit = this.data.cameraActive && this.data.phase === "placed" && this.plane()?.getPlacement();
    if (!hit) this.showProblem(new Error("请先在相机里选定一个可追踪的水平面。"));
    return hit;
  },
  nextTree() {
    if (this.data.busy || !(this.data.plantedId || this.data.localTree)) return;
    this.plane()?.nextTree(this.data.plantedId);
    this.setData({ ...blankDraft(), phase: "scanning", planeMessage: instructions.scanning, localTree: false,
      plantedId: "", greeted: false, problem: "" });
    if (this.data.view) this.render({ ...defaultSelection(), panel: "plant" });
  },
  showPlanted() {
    if (this.data.plantedId) this.go({ panel: "tree", treeId: this.data.plantedId, pointId: "" });
  },
  go(patch: Partial<Selection>) {
    if (this.data.busy) return;
    if (patch.panel === "browse" || patch.panel === "plant") this._nearbyDetail = "";
    this.stopAudio();
    this.setData({ ...blankDraft(), ...planeState(), problem: "" });
    this.render({ limit: 20, ...patch });
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },
  back() {
    const { panel, treeId } = this.data.cursor;
    if (treeId && (panel === "person" || panel === "profile")) this.go({ panel: "tree", personId: "" });
    else if (treeId && treeId === this._nearbyDetail) this.go({ ...defaultSelection(), panel: "plant" });
    else this.go({ panel: "browse", treeId: "", personId: "" });
  },
  changeTab(e: Tap) {
    const tab = e.currentTarget.dataset.tab;
    if (tab === "mine" || tab === "discover") this.go(defaultSelection(tab));
  },
  group(e: Tap) { this.render({ mineGroup: e.currentTarget.dataset.id, limit: 20 }); },
  showMore() { this.render({ limit: this.data.cursor.limit + 20 }); },
  selectSite(e: WechatMiniprogram.PickerChange) {
    const sites = this.data.view?.sites;
    this.render({ pointId: sites?.[Number(e.detail.value)]?.id || "", limit: 20 });
  },
  clearSite() { this.render({ pointId: "", limit: 20 }); },
  marker(e: WechatMiniprogram.MarkerTap) {
    const site = this.data.view?.sites[e.detail.markerId - 1];
    if (site) this.render({ pointId: site.id, limit: 20 });
  },
  person(e: Tap) { this.go({ panel: "person", personId: e.currentTarget.dataset.id }); },
  openTree(e: Tap) {
    if (this.data.busy) return;
    this.go({ panel: "tree", personId: "", treeId: e.currentTarget.dataset.id });
    this.markTreeRead();
  },
  async markTreeRead() {
    if (this._intent && this._intent.body.action !== "read") return;
    if (this.data.cursor.panel === "tree" && this.data.view?.current?.unread) {
      await this.act("read", { tree_id: this.data.cursor.treeId });
    }
  },
  profile() {
    const me = this.data.view?.me;
    if (!me || this.data.busy) return;
    this.go({ panel: "profile" });
    this.setData({ code: me.code, color: me.color, shape: me.shape });
  },
  plant() {
    this.go({ ...defaultSelection(), panel: "plant" });
  },
  edit(e: WechatMiniprogram.Input) {
    if (!this.data.busy) this.setData({ [e.currentTarget.dataset.field]: e.detail.value });
  },
  choose(e: Tap) {
    if (this.data.busy) return;
    const { field, value } = e.currentTarget.dataset;
    this.setData({ [field]: value });
  },
  suggest(e: Tap) {
    if (!this.data.busy) this.setData({ text: e.currentTarget.dataset.text, typing: true });
  },
  // People already on a tree see new messages as news, so a named reply reaches its author.
  reply(e: Tap) {
    if (this.data.busy) return;
    this.setData({ text: "@" + e.currentTarget.dataset.code + " ", typing: true });
    wx.pageScrollTo({ selector: "#message", offsetTop: -120, duration: 200 });
  },
  stopTyping() { if (this.data.typing) this.setData({ typing: false }); },
  async manageEntry(e: Tap) {
    const tree = this.data.view?.current, entry_id = String(e.currentTarget.dataset.id);
    if (!tree || this.data.busy) return;
    const leaf = this.data.view?.leaves.find(l => l.id === entry_id);
    if (!leaf && entry_id !== tree.id) return;
    const options = leaf?.own ? [["remove", "撤回这条留言", "撤回后会彻底删除，无法恢复。"]] : [
      ...(tree.mine ? [["remove", leaf ? "从我的树上移除" : "移除这棵树",
        leaf ? "其他人将不再看到这条留言。" : "树和树上的留言都会停止展示。"]] : []),
      ...(leaf || !tree.mine ? [["report", leaf ? "举报这条留言" : "举报这棵树", "你将不再看到它，组织者会收到举报记录。"]] : []),
    ];
    const epoch = this._epoch;
    const index = await new Promise<number>(resolve => wx.showActionSheet({ itemList: options.map(o => o[1]),
      success: r => resolve(r.tapIndex), fail: () => resolve(-1) }));
    const [action, title, detail] = options[index] ?? [];
    if (!action || !await confirmAction(title, detail) || epoch !== this._epoch) return;
    await this.act(action, { entry_id });
  },
  async locate() {
    if (this.data.busy) return;
    const epoch = this._epoch;
    this.setData({ busy: true, problem: "" });
    try {
      const fix = await locateForest();
      if (epoch !== this._epoch) return;
      this._fix = fix;
      this.render();
    } catch (error) {
      if (epoch === this._epoch) this.showProblem(error);
    } finally {
      if (epoch === this._epoch) this.setData({ busy: false });
    }
  },
  async send(body: RequestBody, epoch: number) {
    const response = await submitForestAction(body);
    if (epoch !== this._epoch || body.placement_id !== this._activity?.id) return;
    const result = response.data as { data?: unknown; error?: string };
    if (response.statusCode < 200 || response.statusCode >= 300) {
      if (body.action !== "view" && response.statusCode >= 400 && response.statusCode < 500) this._intent = null;
      if (response.statusCode === 404 && body.action === "view") this.clearScope();
      throw new Error(result?.error || "提交失败，请重试。");
    }
    const snapshot = parseSnapshot(result?.data);
    const previous = this._snapshot;
    this._snapshot = snapshot;
    this._snapshotAt = Date.now();
    const action = String(body.action);
    if (action !== "view") this._intent = null;
    if (["plant", "leaf", "mark"].includes(action)) {
      this.stopAudio();
      if (action !== "plant") this.setData(blankDraft());
      if (action === "plant") {
        const ids = new Set(previous?.trees.map(t => t.id));
        const planted = snapshot.trees.find(t => t.mine && (snapshot.planted_tree_id
          ? t.id === snapshot.planted_tree_id : !ids.has(t.id)));
        if (!planted || this._sessionLost) {
          // A retry may resolve after the camera session ended or the tree was hidden.
          this.setData({ ...blankDraft(), ...planeState() });
          this.render({ ...defaultSelection("mine"), panel: planted ? "tree" : "browse", treeId: planted?.id || "" });
        } else {
          this.setData({ plantedId: planted.id, greeted: false, retryPlant: false });
          this.render({ treeId: planted.id, pointId: planted.point_id });
        }
      } else if (action === "leaf" && this.data.cursor.panel === "plant") {
        // Stay in the camera: the new message appears around the tree just planted.
        this.setData({ greeted: true });
        this.render();
      } else this.render({ panel: this.data.cursor.treeId ? "tree" : "browse" });
      if (action !== "leaf") wx.pageScrollTo({ scrollTop: 0, duration: 0 });
    } else if (body.entry_id && body.entry_id === this.data.cursor.treeId) {
      this.render(defaultSelection(this.data.cursor.tab));
    } else this.render();
    if (action !== "view" && action !== "read") rememberForest(this._activity);
    const cancelled = action === "leave" && previous?.trees.some(t => t.id === body.tree_id && t.invited);
    if (feedback[action]) wx.showToast({ title: cancelled ? "已撤销邀请" : feedback[action], icon: "success" });
  },

  applyPlaneHit(body: RequestBody, fix: ForestFix) {
    const view = this.data.view;
    const hit = this.validPlacement();
    if (!hit || !view || !this._activity) return false;
    if (hit.simulated || this.data.simulated) throw new Error("模拟平面只可体验，请在真机种植。");
    const issue = plantingIssue(this._activity, fix);
    if (issue) throw new Error(issue);
    // Independent plantings report the displacement from the current device
    // fix. Only the resolved tree location is published to the activity.
    const offset = forestOffset(fix, fix, hit, this._compass?.read() ?? null);
    if (offset) body.ar_offset = offset;
    else {
      const buffer = fix.accuracy + hit.distance;
      const center = this._activity.location;
      if (view.sites.some(s => s.zone !== "plant" && s.radius > 0 && (s.meters ?? Infinity) <= s.radius + buffer) ||
        (center && this._activity.radius_meters && (activityDistance(fix, center) ?? Infinity) + buffer > this._activity.radius_meters))
        throw new Error("暂时无法确认朝向，请远离限制区和活动边界后重试。");
    }
    return true;
  },
  /** An ambiguous network failure keeps the entire original request, including
   * the GPS fix. A changed draft is a new intent. */
  async act(action: string, input: RequestBody = {}) {
    const activity = this._activity;
    if (!activity || this.data.busy || !this._visible) return;
    const retryingPlant = action === "plant" && this.data.retryPlant && this._intent?.body.action === "plant" &&
      this._intent.body.placement_id === activity.id;
    if (!retryingPlant && this.data.view?.current?.readOnly && !["read", "remove", "report"].includes(action)) {
      this.showProblem(new Error("观察区只可阅读。"));
      return;
    }
    const epoch = ++this._epoch;
    const location = action === "plant" || action === "presence" ||
      (this.data.scope && (action === "leaf" || action === "water"));
    const key = JSON.stringify([activity.id, action, input, location]);
    this.setData({ busy: true, loading: false, problem: "" });
    try {
      if (!this._intent || (!retryingPlant && (action === "plant" || this._intent.key !== key))) {
        if (action === "plant") {
          if (!this.validPlacement()) return;
          this._sessionLost = false;
        }
        const participant = await forestParticipantId();
        if (epoch !== this._epoch) return;
        const body: RequestBody = { placement_id: activity.id, participant_id: participant, action, ...input };
        if (action !== "presence") body.idempotency_key = activityRequestKey();
        if (location) {
          const fix = await locateForest(activity.config.maxAccuracyMeters ?? 15);
          if (epoch !== this._epoch) return;
          this._fix = fix;
          this.render();
          if (action === "plant" && !this.applyPlaneHit(body, fix)) return;
          Object.assign(body, { user_lat: fix.latitude, user_lng: fix.longitude, accuracy: fix.accuracy });
        }
        this._intent = { key, body };
      }
      await this.send(this._intent.body, epoch);
    } catch (error) {
      if (epoch === this._epoch) this.showProblem(error);
    } finally {
      if (epoch === this._epoch) this.setData({ busy: false, retryPlant: this._intent?.body.action === "plant" });
    }
  },

  async quick(e: Tap) {
    const { action, id } = e.currentTarget.dataset;
    if (!["presence", "water", "read", "leave", "invite", "accept", "decline"].includes(action)) return;
    const tree_id = this.data.cursor.treeId;
    const epoch = this._epoch;
    const prompts: Record<string, string> = {
      leave: this.data.view?.current?.invited ? "撤销这次邀请？" : "结束这棵树的共同照料？",
      invite: "邀请这个印记共同照料这棵树？",
      presence: "同在这里并点亮的人能看到彼此的印记，约两分钟后熄灭。位置只用来确认你在树下，不会公开。",
    };
    if (prompts[action] && !await confirmAction("林路", prompts[action])) return;
    if (epoch !== this._epoch) return;
    if (action === "presence") return this.act(action);
    return this.act(action, action === "invite" ? { tree_id, person_id: id } : { tree_id });
  },
  async submit(event?: WechatMiniprogram.CustomEvent<{ value?: string }>) {
    const d = this.data;
    if (!d.view || d.busy) return;
    const { panel, treeId } = d.cursor;
    const issue = (message: string) => this.showProblem(new Error(message));
    if (panel === "profile") {
      if (![2,3].includes(Array.from(d.code.trim()).length)) return issue("短印需要 2 至 3 个字。");
      return this.act("mark", { color: d.color, shape: d.shape, code: d.code.trim() });
    }
    if ((panel === "tree" || (panel === "plant" && d.plantedId === treeId)) && treeId && d.view.current?.id === treeId) {
      // A keyboard confirmation can carry the last character before bindinput.
      const value = event?.detail?.value ?? d.text;
      if (value !== d.text) this.setData({ text: value });
      const content = value.replace(/[\r\n\u2028\u2029]+/g, " ").trim();
      if (!content || /^@\S+$/.test(content)) return issue("请写一句话再发送。");
      const limit = d.config.maxLength ?? 280;
      if (content.length > limit) return issue("留言最多 " + limit + " 个字。");
      return this.act("leaf", { tree_id: treeId, content });
    }
    if (panel !== "plant" || d.plantedId || d.localTree) return;
    // Reuse the original location and request key if the receipt was lost.
    if (d.retryPlant && this._intent?.body.action === "plant") return this.act("plant");
    if (d.simulated) return issue("模拟平面只可体验，请在真机种植。");
    return this.act("plant", { species: "memory" });
  },

  // Media from older messages remains readable.
  stopAudio() {
    ++this._audioVersion;
    this._audio?.destroy();
    this._audio = null;
    if (this.data.playing) this.setData({ playing: "" });
  },
  async audio(e: Tap) {
    const path = String(e.currentTarget.dataset.src);
    const stop = this.data.playing === path;
    this.stopAudio();
    if (stop) return;
    const version = this._audioVersion;
    await ensureMediaAudioOutput();
    if (version !== this._audioVersion || !this._visible) return;
    const audio = this._audio = wx.createInnerAudioContext();
    this.setData({ playing: path });
    audio.onEnded(() => { if (this._audio === audio) this.stopAudio(); });
    audio.onError(() => {
      if (this._audio !== audio) return;
      this.stopAudio();
      this.showProblem(new Error("语音播放失败，请重试。"));
    });
    audio.src = path;
    audio.play();
  },
  preview(e: Tap) { wx.previewImage({ urls: [e.currentTarget.dataset.src] }); },
});
