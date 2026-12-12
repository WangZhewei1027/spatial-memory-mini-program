const { locateSceneVpsFrame } = require("../../utils/backend");
const { captureQueryCamera, mapFromScene, alignScene } = require("../../utils/vps-pose");
const { ViewportFrameReader } = require("../../lib/three-runtime/viewport-frame");

// Owns one map/version for the lifetime of a QR scene. The ARRuntime tick is
// after the camera background and before world layers draw any content.
class SceneVps {
  constructor(host, binding) {
    this.host = host;
    this.sceneToMap = mapFromScene(binding.calibration);
    if (!this.sceneToMap || typeof binding.versionId !== "string" || !binding.versionId)
      throw new Error("场景的 VPS 地图标定无效");
    if (host.data.simulatedCamera) throw new Error("请在现场使用手机相机定位此场景");
    this.versionId = binding.versionId;
    this.metersPerUnit = binding.calibration.metersPerUnit;
    this.reader = new ViewportFrameReader(host._runtime.gl);
    this.nextProbeAt = 0;
  }

  tick(now) {
    if (this.stopped || this.request || now < this.nextProbeAt) return;
    const { camera, canvas } = this.host._runtime;
    let data;
    try {
      if (this.capture) {
        data = this.reader.poll();
      } else {
        // GPU readback can complete on a later frame. Copy the pose and
        // projection before starting it, while they still match these pixels.
        this.capture = { pose: camera.matrixWorld.toArray(), projection: camera.projectionMatrix.toArray() };
        data = this.reader.begin(canvas.width, canvas.height);
      }
      if (!data) return;
      const { width, height } = this.reader;
      const capture = captureQueryCamera(this.capture.pose, this.capture.projection, width, height);
      this.capture = null;
      if (!capture) { this.nextProbeAt = now + 1200; return; }
      void this.query({ width, height, data }, capture);
    } catch (error) {
      this.fail(error.message || "无法读取定位所需的相机帧");
    }
  }

  async query(frame, capture) {
    const request = this.request = {};
    const host = this.host;
    try {
      const pose = await locateSceneVpsFrame(host.data.sceneId, host.data.sceneOrganizationId, this.versionId,
        frame, capture.intrinsics, task => { request.task = task; });
      if (!this.current(request) || !pose || !host._arReady) return;
      const rootMatrix = alignScene(this.sceneToMap, this.metersPerUnit, pose, capture.worldFromCamera);
      if (!rootMatrix) return;
      let player = host._mountedScenePreviewPlayer;
      if (!player) {
        player = host._scenePreviewPlayer;
        if (!player) return;
        host._scenePreviewPlayer = null;
        host._scenePreviewPlaced = host._mountScenePlayer(host._scenePreviewAsset, player, rootMatrix);
        if (!host._scenePreviewPlaced) { this.fail("场景放置失败，请重试"); return; }
      } else {
        rootMatrix.decompose(player.root.position, player.root.quaternion, player.root.scale);
        player.root.visible = true;
        if (this.resumePlayback) player.play();
      }
      this.resumePlayback = false;
      this.anchored = true;
      if (host._scenePreviewState !== "ready") host._scenePreviewStatus("ready", "");
    } catch (error) {
      if (!this.current(request)) return;
      if ([400, 401, 403, 404, 409, 422, 426].includes(error.statusCode)) this.fail(error.message);
      else if (!this.anchored) host._scenePreviewStatus("localizing", error.message || "正在重试定位…");
    } finally {
      if (this.request === request) {
        this.request = null;
        this.nextProbeAt = Date.now() + (this.anchored ? 4500 : 1200);
      }
    }
  }

  current(request) {
    return this.request === request && this.host._isAssetPlacementCurrent(this.host._scenePreviewAsset);
  }

  trackingChanged(valid) {
    clearTimeout(this.gapTimer);
    if (valid || this.stopped) return;
    // VK sometimes omits a single viewport while the native tracker remains
    // valid. Sustained gaps and native tracking loss invalidate absolute poses.
    if (this.host._runtime.session.isTracking()) {
      this.gapTimer = setTimeout(() => this.trackingLost(), 400);
    } else this.trackingLost();
  }

  trackingLost() {
    this.resetProbe();
    this.anchored = false;
    const player = this.host._mountedScenePreviewPlayer;
    if (player) {
      player.root.visible = false;
      if (player.state === "playing") {
        this.resumePlayback = true;
        player.pause();
      }
    }
    this.host._scenePreviewStatus("localizing", "请重新环顾场地，恢复定位…");
  }

  resetProbe() {
    clearTimeout(this.gapTimer);
    const task = this.request?.task;
    this.request = this.capture = null;
    task?.abort();
    this.reader.cancel();
    this.nextProbeAt = 0;
  }

  fail(message) {
    this.dispose();
    const player = this.host._mountedScenePreviewPlayer;
    if (player) { player.root.visible = false; player.pause(); }
    this.host._scenePreviewStatus("error", message);
  }

  dispose() {
    if (this.stopped) return;
    this.stopped = true;
    this.resetProbe();
    this.reader.dispose();
  }
}

module.exports = { SceneVps };
