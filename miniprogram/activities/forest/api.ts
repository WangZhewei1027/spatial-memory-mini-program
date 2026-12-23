import { miniappMediaUrl, postMiniapp } from "../../utils/backend";

/** Keep the anonymous device ID and any attached media out of logs and query strings. */
export function submitForestAction(input: Record<string, unknown>) {
  return postMiniapp("/forest", input);
}

export function forestMediaUrl(path: string): string {
  return miniappMediaUrl("/forest/media/", path);
}
