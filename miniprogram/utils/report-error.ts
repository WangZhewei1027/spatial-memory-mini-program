// 小程序错误上报：复用 Web 平台公开的 /api/errors（写入 error_log，scope=client，
// method 以 "miniprogram:" 开头）。同时写入微信实时日志，便于在小程序后台按机型检索。
// 上报只做尽力而为：从不抛出、不重试，自身失败也不再上报，避免级联。
// 去重、限量和报告格式与手机网页、iOS 共用（Web 仓库的 packages/ar-data/errors.ts）；这里只提供微信一侧的环境。
import type * as Shared from "../../vendor/shared/ar-data/errors";
import { resolveBackendBaseUrl } from "./backend-environment";

const shared: typeof Shared = require("../lib/shared/ar-data").errors;
export const { errorMessage, visitorMessage } = shared;

type Context = Record<string, unknown>;
// 项目内置的 typings 早于 getDeviceInfo/getAppBaseInfo，按可选接口访问。
type WxInfo = {
  getDeviceInfo?: () => { brand?: string; model?: string; system?: string; platform?: string };
  getAppBaseInfo?: () => { version?: string; SDKVersion?: string };
};
const wxInfo = (): WxInfo => wx as unknown as WxInfo;

let baseUrl: string | null | undefined;
let environment: Context | undefined;
let realtime: WechatMiniprogram.RealtimeLogManager | null | undefined;

function backendUrl(): string | null {
  if (baseUrl !== undefined) return baseUrl;
  try {
    baseUrl = resolveBackendBaseUrl(wx.getAccountInfoSync().miniProgram.envVersion, wxInfo().getDeviceInfo?.().platform);
  } catch (_) {
    // 环境未知或开发版缺少局域网地址：只写实时日志。
    baseUrl = null;
  }
  return baseUrl;
}

function environmentContext(): Context {
  if (environment) return environment;
  const env: Context = {};
  try {
    const { miniProgram } = wx.getAccountInfoSync();
    env.envVersion = miniProgram.envVersion;
    if (miniProgram.version) env.version = miniProgram.version;
  } catch (_) {}
  try {
    const device = wxInfo().getDeviceInfo?.();
    if (device) Object.assign(env, { brand: device.brand, model: device.model, system: device.system, platform: device.platform });
  } catch (_) {}
  try {
    const app = wxInfo().getAppBaseInfo?.();
    if (app) Object.assign(env, { wechat: app.version, sdk: app.SDKVersion });
  } catch (_) {}
  environment = env;
  return env;
}

function currentRoute(): string {
  try {
    const pages = getCurrentPages();
    return `/${pages[pages.length - 1]?.route || "app"}`;
  } catch (_) {
    return "/app";
  }
}

/**
 * 上报一条错误。source 标明来源（如 "app.onError"、"scene.soundtrack"），
 * context 只放排查所需的少量字段，不放图像、请求体或个人信息。
 */
export const reportError = shared.createErrorReporter({
  client: "miniprogram",
  baseUrl() {
    const base = backendUrl();
    return base && typeof wx.request === "function" ? base : null;
  },
  post(url, data) {
    wx.request({ url, method: "POST", timeout: 10000, header: { "Content-Type": "application/json" }, data, fail: () => {} });
  },
  environment: environmentContext,
  route: currentRoute,
  log(text, context) {
    if (realtime === undefined) realtime = wx.getRealtimeLogManager?.() ?? null;
    realtime?.error(text, context);
  },
});
