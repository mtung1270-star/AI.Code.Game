const modelSelect = document.getElementById('model');
const messageInput = document.getElementById('message');
const systemPromptInput = document.getElementById('systemPrompt');
const output = document.getElementById('output');
const status = document.getElementById('status');
const sendBtn = document.getElementById('sendBtn');

async function loadModels() {
  const res = await fetch('/api/models');
  const data = await res.json();

  modelSelect.innerHTML = '';
  data.models.forEach((model) => {
    const option = document.createElement('option');
    option.value = model;
    option.textContent = model;
    modelSelect.appendChild(option);
  });

  status.textContent = `Provider: ${data.provider}. Có ${data.models.length} model khả dụng.`;
}

async function sendMessage() {
  const message = messageInput.value.trim();
  if (!message) {
    status.textContent = 'Bạn chưa nhập tin nhắn.';
    return;
  }

  sendBtn.disabled = true;
  status.textContent = 'Đang gửi...';

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: modelSelect.value,
        systemPrompt: systemPromptInput.value.trim(),
        message
      })
    });

    const data = await res.json();
    if (!res.ok) {
      output.textContent = `${data.error}\n${data.details || ''}`;
      status.textContent = 'Có lỗi xảy ra.';
      return;
    }

    output.textContent = data.answer || '(không có text trả về)';
    status.textContent = `Xong với model: ${data.model}`;
  } catch (error) {
    output.textContent = error.message;
    status.textContent = 'Lỗi kết nối.';
  } finally {
    sendBtn.disabled = false;
  }
}

sendBtn.addEventListener('click', sendMessage);
loadModels();
