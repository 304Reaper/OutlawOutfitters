// OutlawBot v1 — Customer Support & Brand Promoter

document.addEventListener("DOMContentLoaded", () => {
  const botBox = document.createElement("div");
  botBox.id = "outlawBot";
  botBox.innerHTML = `
    <div class="bot-header">🤖 ReaperBot Online</div>
    <div class="bot-body">
      <div id="botLog">Welcome to Outlaw Outfitters! Ask me anything.</div>
      <input type="text" id="botInput" placeholder="Type your question..." />
      <button id="botSend">Send</button>
    </div>
  `;
  document.body.appendChild(botBox);

  const botLog = document.getElementById("botLog");
  const botInput = document.getElementById("botInput");
  const botSend = document.getElementById("botSend");

  botSend.addEventListener("click", () => {
    const userMsg = botInput.value.trim();
    if (!userMsg) return;

    botLog.innerHTML += `<div class="user-msg">🧍 ${userMsg}</div>`;
    botInput.value = "";

    let reply = "🤖 I'm not sure how to answer that yet.";

    const msg = userMsg.toLowerCase();

    if (msg.includes("hoodie")) {
      reply = "🔥 Our 304 Reaper Hoodies are flying off the shelves. Check the Apparel section!";
    } else if (msg.includes("ai kit") || msg.includes("prompt")) {
      reply = "💡 The AI Prompt Kit is in Digital Kits — built for creators like you.";
    } else if (msg.includes("music")) {
      reply = "🎵 Bub Outlaw’s latest tracks are in the Music section. Tap in and turn up.";
    } else if (msg.includes("shipping")) {
      reply = "📦 All orders are fulfilled by our partners. Fast, reliable, and tracked.";
    } else if (msg.includes("contact")) {
      reply = "📬 Hit us up via the Contact page or DM @304Reaper on socials.";
    } else if (msg.includes("motion")) {
      reply = "🎬 The Motion Kids Pack is in Digital Kits — perfect for your next project.";
    } else if (msg.includes("earbuds")) {
      reply = "🔊 Wireless earbuds are in the Tech section — outlaw sound, outlaw price.";
    }

    botLog.innerHTML += `<div class="bot-msg">${reply}</div>`;
    botLog.scrollTop = botLog.scrollHeight;
  });
});