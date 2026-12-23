import type { ArPageContext, DetailEvent } from "./context";
import type { createUiRegistry } from "../../../utils/ar-ui/registry";
export const runtimeData = { retrievalMode: "hybrid", mapConfigReady: false, footerEnabled: false, runtimeState: "等待相机", runtimeError: "", renderLayers: [] as { id: string; label: string; enabled: boolean; state: string; nodes: number; error: string }[] };
export const runtimeMethods = {
  onRenderLayers(event: DetailEvent) {
    this.setData({ renderLayers: Array.isArray(event.detail.layers) ? event.detail.layers : [] });
    this.syncUI();
  },
  onAssetError(event: DetailEvent) {
    const message = event.detail?.message || "素材加载失败";
    this.setData({ runtimeError: String(message) });
    this.syncUI();
    const now = Date.now();
    if (now - ((this as any)._lastAssetErrorAt || 0) < 5000) return;
    (this as any)._lastAssetErrorAt = now;
    wx.showToast({ title: String(message).slice(0, 50), icon: "none", duration: 3000 });
  },
  onMapConfigLoad(e: DetailEvent) {
    const { ready, retrievalMode, footerEnabled } = e.detail;
    this.setData({ mapConfigReady: ready === true, footerEnabled: ready === true && footerEnabled === true, recognitionHintActive: false,
      ...(ready === true ? { retrievalMode, recognitionLocked: false, recognitionStatus: "等待 AR 相机就绪", matchProgress: "", recognitionDiagnostic: "", recognitionPhase: "idle" } : {}) });
    this.onActivityContextChange();
    this.syncUI();
  },
  onRenderStatus(event: DetailEvent) {
    const { state, renderer, message } = event.detail;
    this.setData({ runtimeState: renderer === "simulated-three" && state === "trackingready" ? "模拟画面" : state || "未知",
      runtimeError: state === "error" ? message || "相机异常" : "" });
    this.syncUI();
  },
} satisfies ThisType<ArPageContext>;
export function registerRuntime(page: ArPageContext, registry: ReturnType<typeof createUiRegistry>) {
  const runtime = registry.register({ id: "runtime", slot: "scene" });
  const diagnostics = registry.register({ id: "diagnostics", slot: "top" });
  const branding = registry.register({ id: "branding", slot: "overlay" });
  return { sync() {
    runtime.update({ enabled: true }); diagnostics.update({ enabled: true }); branding.update({ enabled: page.data.footerEnabled });
    runtime.publishDebug([{ key: "camera", label: "相机", value: page.data.runtimeError || page.data.runtimeState, level: page.data.runtimeError ? "error" : "info", order: 40 }, ...page.data.renderLayers.filter(layer => layer.enabled || layer.error).map((layer, index) => ({
      key: `layer:${layer.id}`, label: layer.label, value: layer.error || `${layer.nodes} 项 · ${layer.state === "running" ? "运行" : "暂停"}`,
      level: layer.error ? "error" as const : "info" as const, order: 50 + index,
    }))]);
  } };
}
