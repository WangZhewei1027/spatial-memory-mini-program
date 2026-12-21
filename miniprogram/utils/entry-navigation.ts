import type { ScanConfig } from "./backend";

export function scenePreviewUrl({ sceneId = "", organizationId = "" }: ScanConfig): string {
  return `/pages/scene/scene?sceneId=${encodeURIComponent(sceneId)}&organizationId=${encodeURIComponent(organizationId)}`;
}

export function forestUrl(organizationId: string, activity: { id: string; workspace_id: string }, treeId?: string): string {
  return `/pages/forest/forest?organizationId=${encodeURIComponent(organizationId)}&workspaceId=${encodeURIComponent(activity.workspace_id)}&placementId=${encodeURIComponent(activity.id)}`
    + (treeId ? `&treeId=${encodeURIComponent(treeId)}` : "");
}
