// WeChat's side of the shared camera session: VisionKit v2 is the AR engine.
const { CameraSessionController } = require("../shared/ar-runtime");

function describeStartError(error) {
  const code =
    typeof error === "number" ? error : (error.errCode ?? error.code);
  const messages = {
    104: "用户取消相机授权",
    112: "请在微信小程序隐私协议中声明相机接口",
    2000002: "设备不支持 VisionKit v2",
    2000003: "系统不支持 VisionKit v2",
    2000004: "设备不支持 VisionKit v2",
    2003000: "AR 会话不可用",
    2003001: "请开启微信的系统相机权限",
    2003002: "请开启小程序的相机权限",
  };
  return `${messages[code] || error.errMsg || "VisionKit 启动失败"} (${code ?? JSON.stringify(error)})`;
}
/** What the shared runtime needs to know about this platform's camera. */
function visionKit(api = wx) {
  return { api, name: "VisionKit", metricName: "VisionKit v2", describeStartError };
}
class VKSessionController extends CameraSessionController {
  constructor(options) {
    super({ ...visionKit(options.api), ...options });
  }
}
module.exports = { VKSessionController, describeStartError, visionKit };
