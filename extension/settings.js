document.documentElement.setAttribute("data-fix-my-mist-extension", "");

chrome.runtime.onMessage.addListener((request, sender, reply) => {
  const key = (id) => `fix-my-mist:${id}`;
  if (request.type === "read") {
    reply(request.ids.filter((id) => localStorage.getItem(key(id)) === "off"));
  } else if (request.type === "write") {
    localStorage.setItem(key(request.id), request.on ? "on" : "off");
    reply(true);
  } else if (request.type === "reload") {
    reply(true);
    location.reload();
  }
});
