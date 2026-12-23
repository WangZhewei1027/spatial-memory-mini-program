const shared = require("../shared/scene-player");

/** The shared rule with a phone's minimum: AR content can sit far from the camera. */
function sceneFarPlane(camera, content, minimum = 300) {
  return shared.sceneFarPlane(camera, content, minimum);
}

module.exports = { sceneFarPlane };
