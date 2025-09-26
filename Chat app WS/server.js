const express = require("express");
const fs = require("fs");
const cors = require("cors");
const http = require("http");
const { WebSocketServer } = require("ws");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const MESSAGE_FILE = "./messages.json";

function getMessages() {
  if (!fs.existsSync(MESSAGE_FILE)) return [];
  return JSON.parse(fs.readFileSync(MESSAGE_FILE));
}

function saveMessage(msg) {
  const messages = getMessages();
  messages.push(msg);
  fs.writeFileSync(MESSAGE_FILE, JSON.stringify(messages, null, 2));
}

app.get("/messages", (req, res) => {
  res.json(getMessages());
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  ws.send(JSON.stringify({ type: "messages", messages: getMessages() }));

  ws.on("message", (message) => {
    const msg = JSON.parse(message);
    msg.timestamp = Date.now();
    saveMessage(msg);
    wss.clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(JSON.stringify({ type: "new_message", msg }));
      }
    });
  });
});

const PORT = 3002;
server.listen(PORT, "0.0.0.0", () => {
  if (!fs.existsSync(MESSAGE_FILE)) fs.writeFileSync(MESSAGE_FILE, "[]");
  console.log(`WebSocket chat server running on http://localhost:${PORT}`);
});
