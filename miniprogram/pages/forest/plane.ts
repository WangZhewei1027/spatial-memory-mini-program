import { TREE_NAME, type ForestSnapshot, type Mark } from "../../activities/forest/state";
import type { ActivityPlacement } from "../../utils/activity-state";
import type { ForestFix } from "../../activities/forest/location";

export type PlanePhase = "starting" | "scanning" | "ready" | "occupied" | "placed" | "lost" | "error";
export type PlaneStatus = { phase: PlanePhase; message?: string; simulated?: boolean };
export type PlaneController = {
  lockCenter(): void;
  reset(): void;
  nextTree(plantedId: string): void;
  setNearby(payload: {
    activity: ActivityPlacement; snapshot: ForestSnapshot; excludeIds: string[];
    fix: ForestFix; heading: number | null;
  } | null): { treeId: string; distance: number }[];
  retry(): void;
  getPlacement(): { right: number; forward: number; distance: number; simulated?: boolean } | null;
};

export const instructions: Record<PlanePhase, string> = {
  starting: "正在开启 AR 相机…",
  scanning: "对准光线充足的地面，缓慢左右平移手机",
  ready: "找到水平面了。轻点地面，预览树苗",
  occupied: "这里已有一棵树，请轻点旁边的空地",
  placed: "轻点其他位置可移动树苗",
  lost: "请对准刚才的位置，等待空间追踪恢复",
  error: "相机暂不可用，请在支持 AR 的手机上重试",
};

export function planeState() {
  return {
    phase: "starting" as PlanePhase, planeMessage: instructions.starting,
    plantedId: "", localTree: false, retryPlant: false,
    sapling: sapling(),
  };
}

export function sapling(author?: Mark) {
  return { species: "memory" as const, ...(author ? { author } : {}), title: TREE_NAME };
}

// The map AR page beneath us may still own the platform GPS and compass.
export function sharesMapSensors() {
  return typeof getCurrentPages === "function" && getCurrentPages().some(p => p.route === "pages/ar/ar");
}

export function watchHeading() {
  let heading: number | null = null;
  let active = true;
  const listener = (res: WechatMiniprogram.OnCompassChangeCallbackResult) => {
    if (active && Number.isFinite(res.direction)) heading = res.direction;
  };
  const shared = sharesMapSensors();
  if (typeof wx.startCompass === "function" && typeof wx.onCompassChange === "function") {
    wx.onCompassChange(listener);
    wx.startCompass({ fail() { heading = null; } });
  }
  return {
    read: () => heading,
    stop() {
      active = false;
      wx.offCompassChange?.(listener);
      if (!shared) wx.stopCompass?.({});
    },
  };
}
