const byId = (id) => document.getElementById(id);
const ids = FIXES.map((fix) => fix.id);
let gameTabs = [];

async function ask(tab, request) {
  try {
    return await chrome.tabs.sendMessage(tab.id, request, { frameId: 0 });
  } catch {
    return undefined;
  }
}

const tellGame = (request) => Promise.all(gameTabs.map((tab) => ask(tab, request)));

async function findGame() {
  const tabs = await chrome.tabs.query({});
  const answers = await Promise.all(tabs.map((tab) => ask(tab, { type: "read", ids })));
  gameTabs = tabs.filter((tab, index) => Array.isArray(answers[index]));
  return gameTabs.length ? answers.filter(Array.isArray).flat() : undefined;
}

function switchRow(fix, off) {
  const row = document.createElement("label");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.setAttribute("role", "switch");
  input.checked = !off.includes(fix.id);
  input.addEventListener("change", async () => {
    await tellGame({ type: "write", id: fix.id, on: input.checked });
    byId("apply").hidden = false;
  });
  row.append(fix.title, input);
  return row;
}

function showFixes(off) {
  const heading = document.createElement("h2");
  heading.textContent = "Экспериментальные";
  byId("fixes").append(
    ...FIXES.filter((fix) => !fix.experimental).map((fix) => switchRow(fix, off)),
    heading,
    ...FIXES.filter((fix) => fix.experimental).map((fix) => switchRow(fix, off))
  );
  byId("fixes").hidden = false;
}

byId("version").textContent = chrome.runtime.getManifest().version;
byId("reload").addEventListener("click", async () => {
  await tellGame({ type: "reload" });
  window.close();
});

findGame().then((off) => {
  if (off) showFixes(off);
  else byId("no-game").hidden = false;
});
