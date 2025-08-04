const { app, BrowserWindow } = require("electron");
const { getAISuggestion } = require("./openAIClient");

let win;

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

  async function onSpeechRecognized(spokenText) {
    //     console.log("Recognized:", spokenText);
    //     if (!spokenText) return;
    // Call the AI client to get a suggestion based on the spoken text
    const aiSuggestion = await getAISuggestion("What is nodejs?");
    win.webContents.send("display-text", aiSuggestion);
  }
  onSpeechRecognized();
}

app.whenReady().then(createWindow);
