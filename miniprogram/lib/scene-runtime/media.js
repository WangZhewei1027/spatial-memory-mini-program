// Scene surfaces (text, pictures, video, audio) are shared with the Web
// (packages/scene-player). This file passes in WeChat's decoders and players.
const { createSurfaceFactory } = require("../shared/scene-player");
const { loadTexture } = require("../three-runtime/resources");
const { createSceneMediaContext, createAudioPlayback } = require("./media-audio");
const { createVideoPlayback } = require("./media-video");
const { createVideoSoundtrack } = require("./media-video-audio");

const createSceneSurface = createSurfaceFactory({
  async loadTexture(url, { canvas }) {
    if (!canvas?.createImage) throw new Error("图片素材缺少 Canvas 图片解码器");
    return loadTexture(canvas, url);
  },
  createTextCanvas() {
    if (typeof wx.createOffscreenCanvas !== "function") throw new Error("此微信版本不支持空间文字，请升级微信后重试");
    return wx.createOffscreenCanvas({ type: "2d", width: 1, height: 1 });
  },
  createMediaContext: createSceneMediaContext,
  createAudioPlayback,
  createVideoPlayback,
  createVideoSoundtrack,
});

module.exports = { createSceneSurface, createSceneMediaContext };
