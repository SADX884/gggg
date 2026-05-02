function addMsg(text, type) {
  const chat = document.getElementById("chat");
  const div = document.createElement("div");
  div.className = `msg ${type}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function showTyping() {
  document.getElementById("typingIndicator").classList.remove("hidden");
  document.getElementById("chat").scrollTop = document.getElementById("chat").scrollHeight;
}

function hideTyping() {
  document.getElementById("typingIndicator").classList.add("hidden");
}

async function send() {
  const input = document.getElementById("msg");
  const text = input.value.trim();
  if (!text) return;

  addMsg(text, "user");
  input.value = "";
  showTyping();

  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text })
    });
    const data = await res.json();
    hideTyping();
    addMsg(data.reply || data.error || "حدث خطأ", "bot");
  } catch (err) {
    hideTyping();
    addMsg("❌ تعذر الاتصال بالسيرفر", "bot");
  }
}