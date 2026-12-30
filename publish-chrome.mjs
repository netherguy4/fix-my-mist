import { readFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const { CWS_TOKEN, CWS_PUBLISHER_ID, CWS_ITEM_ID } = process.env;
const api = "https://chromewebstore.googleapis.com";
const item = `v2/publishers/${CWS_PUBLISHER_ID}/items/${CWS_ITEM_ID}`;

async function request(path, body) {
  const response = await fetch(api + path, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${CWS_TOKEN}`,
      ...(body && { "Content-Type": Buffer.isBuffer(body) ? "application/zip" : "application/json" })
    },
    body,
    signal: AbortSignal.timeout(180000)
  });
  if (!response.ok) throw new Error(`${path}: HTTP ${response.status} ${(await response.json()).error?.message}`);
  return response.json();
}

const status = () => request(`/${item}:fetchStatus`);
const { publishedItemRevisionStatus: live, submittedItemRevisionStatus: pending } = await status();
const version = JSON.parse(readFileSync("extension/manifest.json", "utf8")).version;
const matches = revision => revision?.distributionChannels?.some(channel => channel.crxVersion === version);
if (process.argv[2] === "--check") {
  console.log("Chrome:", live?.state, pending?.state);
} else if (matches(live) || (pending?.state === "PENDING_REVIEW" && matches(pending))) {
  console.log("Chrome: версия уже отправлена", version);
} else {
  if (["PENDING_REVIEW", "STAGED"].includes(pending?.state)) throw new Error("Предыдущая версия ещё не опубликована");
  let { uploadState } = await request(`/upload/${item}:upload`, readFileSync(process.argv[2]));
  for (let attempt = 0; uploadState === "IN_PROGRESS" && attempt < 60; attempt++) {
    await sleep(5000);
    uploadState = (await status()).lastAsyncUploadState;
  }
  if (uploadState !== "SUCCEEDED") throw new Error(`Ошибка загрузки: ${uploadState}`);
  const { state } = await request(`/${item}:publish`, "{}");
  if (!["PENDING_REVIEW", "PUBLISHED"].includes(state)) throw new Error(`Chrome: ${state}`);
  console.log("Chrome:", state);
}
