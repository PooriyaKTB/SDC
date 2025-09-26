const messagesDiv = document.getElementById('messages');
const form = document.getElementById('form');
const userInput = document.getElementById('user');
const textInput = document.getElementById('text');

function renderMessage(msg) {
  const div = document.createElement('div');
  div.innerHTML = `<strong>${msg.user}:</strong> ${msg.text} <span style="color:gray;font-size:small">(${new Date(msg.timestamp).toLocaleTimeString()})</span>`;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

const protocol = location.protocol === 'https:' ? 'wss' : 'ws';
const ws = new WebSocket(`${protocol}://${location.host}`);

ws.onmessage = event => {
  const data = JSON.parse(event.data);
  if (data.type === 'messages') {
    messagesDiv.innerHTML = '';
    data.messages.forEach(renderMessage);
  } else if (data.type === 'new_message') {
    renderMessage(data.msg);
  }
};

form.onsubmit = e => {
  e.preventDefault();
  const msg = {
    user: userInput.value.trim() || 'Anonymous',
    text: textInput.value.trim()
  };
  ws.send(JSON.stringify(msg));
  textInput.value = '';
};
