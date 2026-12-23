import { UUID } from "../../utils/activity-state";

const FOREST_PARTICIPANT_KEY = "forest:participant:v1";
let forestParticipant: Promise<string> | undefined;

// Forest ownership must never reuse the identifier sent in check-in query strings.
// Resolve concurrent AR and page requests to a single persisted, random UUID.
async function loadForestParticipant(): Promise<string> {
  try {
    const saved = wx.getStorageSync(FOREST_PARTICIPANT_KEY);
    if (typeof saved === "string" && UUID.test(saved)) return saved;
  } catch (_) { throw new Error("无法读取林路印记，请稍后重试。"); }
  const bytes = await new Promise<Uint8Array>((resolve, reject) => {
    const fail = () => reject(new Error("无法生成林路印记，请更新微信后重试。"));
    if (typeof wx.getRandomValues !== "function") return fail();
    wx.getRandomValues({ length: 16, fail, success: ({ randomValues }) => {
      if (randomValues?.byteLength !== 16) return fail();
      resolve(new Uint8Array(randomValues));
    } });
  });
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const id = Array.from(bytes, (byte, i) =>
    ([4, 6, 8, 10].includes(i) ? "-" : "") + byte.toString(16).padStart(2, "0")).join("");
  try { wx.setStorageSync(FOREST_PARTICIPANT_KEY, id); }
  catch (_) { throw new Error("无法保存林路印记，请检查设备存储空间后重试。"); }
  return id;
}

export function forestParticipantId(): Promise<string> {
  return forestParticipant ??= loadForestParticipant().catch(error => {
    forestParticipant = undefined;
    throw error;
  });
}
