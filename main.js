const { app, BrowserWindow } = require("electron");
const { getAISuggestion } = require("./openAIClient");
const express = require("express");

let win;
const appServer = express();

appServer.use(express.json());

function createWindow() {
  win = new BrowserWindow({
    width: 800,
    height: 200,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    focusable: false,
    fullscreenable: false,
    hasShadow: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  win.setIgnoreMouseEvents(true);
  win.setContentProtection(true);
  win.loadFile("index.html");

  // Simulate AI suggestion every 5 seconds
  //   setInterval(() => {
  //     const sampleText = `💡 Suggestion at ${new Date().toLocaleTimeString()}`;
  //     console.log("Sending:", sampleText);
  //     win.webContents.send("display-text", aiResponse);
  //   }, 5000);

//   async function onSpeechRecognized(spokenText) {
//     //     console.log("Recognized:", spokenText);
//     //     if (!spokenText) return;
//     // Call the AI client to get a suggestion based on the spoken text
//     const aiSuggestion = await getAISuggestion("What is nodejs?");
//     win.webContents.send("display-text", aiSuggestion);
//   }
//   onSpeechRecognized();
}

app.whenReady().then(createWindow);

appServer.post("/transcript", async (req, res) => {
  const text = req.body.text;
  if (!text) return res.status(400).json({ error: "Missing text" });

  console.log("🎙️ Received transcript:", text);

  try {
    const suggestion = await getAISuggestion(text);
    win.webContents.send("display-text", suggestion);

    res.json({ message: "AI response sent to overlay", suggestion });
  } catch (err) {
    console.error("❌ Error generating AI suggestion:", err);
    res.status(500).json({ error: "Failed to generate suggestion" });
  }
});

appServer.listen(3001, () => {
  console.log("🚀 Transcript API listening on http://localhost:3001");
});
