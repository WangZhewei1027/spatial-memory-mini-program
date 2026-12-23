import type { ActivityArPage } from "../registry";
import { submitActivityRecord } from "../../utils/backend";
import { reportError } from "../../utils/report-error";
import { activityParticipantId, activityRequestKey, withinActivityScope, type ActivityPlacement, type ActivitySubmission } from "../../utils/activity-state";

export function danmakuMaxLength(activity: ActivityPlacement | null): number {
  return Math.min(500, Math.max(1, Math.floor(activity?.config.maxLength || 200)));
}

type DetailEvent = Pick<WechatMiniprogram.CustomEvent, "detail">;

/** The message composer on the AR page. One activity is active at a time. */
export const danmakuArPage: ActivityArPage = {
  data: { textContent: "", isSubmitting: false, canSubmit: false,
    danmakuActivities: [] as ActivityPlacement[], activeDanmaku: null as ActivityPlacement | null,
    selectedDanmakuIdx: 0, danmakuLimit: 200, danmakuInRange: false },
  methods: {
    onTextInput(e: DetailEvent) {
      if (this.data.isSubmitting) return;
      const textContent = e.detail.value;
      if (textContent !== this.data.textContent) this._danmakuIntent = null;
      this.setData({ textContent });
      this.refreshCanSubmit();
    },
    onDanmakuActivityChange(event: DetailEvent) {
      if (this.data.isSubmitting) return;
      const selectedDanmakuIdx = Number(event.detail.value);
      const activeDanmaku = this.data.danmakuActivities[selectedDanmakuIdx];
      if (!activeDanmaku) return;
      this._danmakuIntent = null;
      this.setData({ selectedDanmakuIdx, activeDanmaku, danmakuLimit: danmakuMaxLength(activeDanmaku) });
      this.refreshCanSubmit();
    },
    refreshCanSubmit() {
      const text = this.data.textContent.trim();
      const danmakuInRange = withinActivityScope(this.data.activeDanmaku, this.data.location);
      this.setData({ danmakuInRange, canSubmit: this.data.mapConfigReady && !!text && text.length <= this.data.danmakuLimit && danmakuInRange && !this.data.isSubmitting });
    },
    async submitText() {
      if (this.data.isSubmitting) return;
      this.refreshCanSubmit();
      const { textContent, location, activeDanmaku } = this.data;
      if (!this.data.canSubmit || !location || !activeDanmaku) {
        wx.showToast({ title: !this.data.mapConfigReady ? "请等待地图设置加载" : !activeDanmaku ? "当前没有留言活动" : !location ? "请等待定位" : !this.data.danmakuInRange ? "请进入活动范围" : "请检查留言内容", icon: "none" });
        return;
      }
      const sendText = textContent.trim();
      let intent = this._danmakuIntent as ActivitySubmission | null;
      if (!intent || intent.placement_id !== activeDanmaku.id || intent.content !== sendText) {
        intent = { placement_id: activeDanmaku.id, kind: "danmaku", content: sendText, user_lat: location.latitude, user_lng: location.longitude,
          participant_id: activityParticipantId(), idempotency_key: activityRequestKey() };
        this._danmakuIntent = intent;
      }
      this.setData({ isSubmitting: true, canSubmit: false });
      try {
        const response = await submitActivityRecord(intent);
        if (response.statusCode !== 200 || typeof response.data?.id !== "string") {
          if (response.statusCode >= 400 && response.statusCode < 500) this._danmakuIntent = null;
          throw new Error(response.data?.error || "发送失败，请重试");
        }
        this._danmakuIntent = null;
        if (this._unloaded) return;
        if (this.data.textContent === textContent) this.setData({ textContent: "" });
        if (this._activityVisible !== false && this.data.activeDanmaku?.id === intent.placement_id)
          this.selectComponent("#main-frame")?.dispatchActivity("danmaku", "publish", { text: sendText, record: response.data });
      } catch (err) {
        console.error("[活动留言] 发送失败:", err);
        reportError("activities.submit", err);
        if (!this._unloaded) wx.showToast({ title: "发送失败，内容已保留", icon: "none" });
      } finally {
        if (!this._unloaded) {
          this.setData({ isSubmitting: false });
          this.refreshCanSubmit();
        }
      }
    },
  },
  apply(page, danmakuActivities) {
    const selected = Math.max(0, danmakuActivities.findIndex(activity => activity.id === page.data.activeDanmaku?.id));
    const activeDanmaku = danmakuActivities[selected] || null;
    return { danmakuActivities, activeDanmaku, selectedDanmakuIdx: selected, danmakuLimit: danmakuMaxLength(activeDanmaku) };
  },
  clear: () => ({ danmakuActivities: [], activeDanmaku: null, canSubmit: false }),
  applied: page => page.refreshCanSubmit(),
  contextChanged: page => page.refreshCanSubmit(),
  register(page, registry) {
    const danmaku = registry.register({ id: "danmaku", slot: "bottom", order: 20, keyboard: true,
      navigation: { label: "留言", icon: "message-circle" }, actions: {
        input: payload => page.onTextInput({ detail: payload }), select: payload => page.onDanmakuActivityChange({ detail: payload }),
        submit: () => page.submitText(), retry: () => page.refreshActivities(),
        keyboard: payload => page.onKeyboardHeightChange({ detail: payload }), blur: () => page.onComposerBlur(),
      } });
    return { sync() {
      const d = page.data;
      // The composer also carries the loading and retry states of the whole activity list.
      danmaku.update({ enabled: !!d.activeDanmaku || d.activitiesLoading || !!d.activitiesError, badge: d.activitiesError ? "warning" : "" });
    } };
  },
  count: page => page.data.danmakuActivities.length,
  usesKeyboard: page => !!page.data.activeDanmaku,
};
