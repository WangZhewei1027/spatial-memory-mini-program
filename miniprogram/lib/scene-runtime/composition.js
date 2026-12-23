// The scene player is shared with the Web (packages/scene-player in the Web repository).
// This file passes in what depends on WeChat: the model cache and the native media surfaces.
const { createCompositionPlayer: createSharedPlayer, clipTime, selectClip } = require("../shared/scene-player");

function createCompositionPlayer(manifest, { modelCache, canvas = modelCache?.canvas, surfaceFactory, ...options } = {}) {
  // Native media is loaded only by a scene that has text, pictures, video or audio.
  const media = () => require("./media");
  return createSharedPlayer(manifest, {
    ...options,
    canvas,
    loadModel: modelCache ? (url) => modelCache.acquire(url) : undefined,
    createSurface: surfaceFactory || ((...args) => media().createSceneSurface(...args)),
    createMediaContext: surfaceFactory ? undefined : () => media().createSceneMediaContext(),
  });
}

module.exports = { createCompositionPlayer, clipTime, selectClip };
