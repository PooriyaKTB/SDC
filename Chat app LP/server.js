const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const MESSAGE_FILE = "./messages.json";

let clients = [];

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
  const since = parseInt(req.query.since || 0, 10);
  const messages = getMessages();
  const newMessages = messages.filter((m) => m.timestamp > since);
  if (newMessages.length > 0) {
    res.json(newMessages);
  } else {
    clients.push({ res, since });
    setTimeout(() => {
      res.json([]);
      clients = clients.filter((c) => c.res !== res);
    }, 25000);
  }
});

function notifyClients() {
  const messages = getMessages();
  clients.forEach(({ res, since }) => {
    const newMessages = messages.filter((m) => m.timestamp > since);
    res.json(newMessages);
  });
  clients = [];
}

app.post("/messages", (req, res) => {
  const msg = {
    user: req.body.user || "Anonymous",
    text: req.body.text || "",
    timestamp: Date.now(),
  };
  saveMessage(msg);
  notifyClients();
  res.status(201).json({ status: "ok" });
});

const PORT = 3001;
app.listen(PORT, "0.0.0.0", () => {
  if (!fs.existsSync(MESSAGE_FILE)) fs.writeFileSync(MESSAGE_FILE, "[]");
  console.log(`Long polling chat server running on http://localhost:${PORT}`);
});
