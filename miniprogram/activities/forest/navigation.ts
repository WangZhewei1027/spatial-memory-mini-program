export function forestUrl(organizationId: string, activity: { id: string; workspace_id: string }, treeId?: string): string {
  return `/pages/forest/forest?organizationId=${encodeURIComponent(organizationId)}&workspaceId=${encodeURIComponent(activity.workspace_id)}&placementId=${encodeURIComponent(activity.id)}`
    + (treeId ? `&treeId=${encodeURIComponent(treeId)}` : "");
}
