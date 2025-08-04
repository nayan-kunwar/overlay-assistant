const { ipcRenderer } = require("electron");

ipcRenderer.on("display-text", (event, suggestion) => {
  console.log("Received:", suggestion);
  const el = document.getElementById("overlay-text");
  if (el) el.textContent = suggestion;
});
