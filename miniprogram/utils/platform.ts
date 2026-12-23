// How the shared packages reach WeChat: they never use `wx` themselves, a host passes these in.
// The mobile web and the iOS app pass their own versions (Web repository, docs/adr/0004-shared-ar-runtime.md).
import type { KeyValueStorage, LocationSample, PendingRequest, RequestOptions } from "../../vendor/shared/ar-data/platform";

export function request<T = unknown>(options: RequestOptions): PendingRequest<T> {
  let task: { abort?: () => void } | undefined;
  const response = new Promise<{ statusCode: number; data: T }>((resolve, reject) => {
    task = wx.request({
      url: options.url, method: options.method, timeout: options.timeout, header: options.headers,
      data: options.data as WechatMiniprogram.IAnyObject | ArrayBuffer | undefined,
      success: (result) => resolve(result as { statusCode: number; data: T }),
      fail: reject,
    }) as { abort?: () => void } | undefined;
  });
  return { response, abort: () => task?.abort?.() };
}

export const storage: KeyValueStorage = {
  get: (key) => wx.getStorageSync(key),
  set: (key, value) => wx.setStorageSync(key, value),
};

export function randomBytes(length: number): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    const fail = () => reject(new Error("random values are not available"));
    if (typeof wx.getRandomValues !== "function") return fail();
    wx.getRandomValues({ length, fail, success: ({ randomValues }) => randomValues ? resolve(new Uint8Array(randomValues)) : fail() });
  });
}

/** One reading, as accurate as WeChat allows. A refused permission rejects with `denied: true`. */
export function readLocation(): Promise<LocationSample> {
  return new Promise((resolve, reject) => wx.getLocation({
    type: "wgs84", isHighAccuracy: true, highAccuracyExpireTime: 5000,
    success: resolve,
    fail: (error) => reject({ denied: /auth deny|auth denied|permission denied/i.test(error?.errMsg), errMsg: error?.errMsg }),
  }));
}
