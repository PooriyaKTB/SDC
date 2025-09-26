const messagesDiv = document.getElementById('messages');
const form = document.getElementById('form');
const userInput = document.getElementById('user');
const textInput = document.getElementById('text');

let lastTimestamp = 0;

function renderMessage(msg) {
  const div = document.createElement('div');
  div.innerHTML = `<strong>${msg.user}:</strong> ${msg.text} <span style="color:gray;font-size:small">(${new Date(msg.timestamp).toLocaleTimeString()})</span>`;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function pollMessages() {
  fetch(`/messages?since=${lastTimestamp}`)
    .then(res => res.json())
    .then(newMessages => {
      if (newMessages.length > 0) {
        newMessages.forEach(msg => {
          renderMessage(msg);
          lastTimestamp = Math.max(lastTimestamp, msg.timestamp);
        });
      }
      pollMessages();   
    })
    .catch(() => setTimeout(pollMessages, 2000));
}

form.onsubmit = e => {
  e.preventDefault();
  const msg = {
    user: userInput.value.trim() || 'Anonymous',
    text: textInput.value.trim()
  };
  fetch('/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(msg)
  });
  textInput.value = '';
};

window.onload = pollMessages;
