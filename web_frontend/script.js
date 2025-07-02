function addMessage(text, sender) {
  const chatWindow = document.getElementById("chatWindow");
  const message = document.createElement("div");
  message.className = `message ${sender}`;
  message.innerText = text;
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

async function handleAction(action) {
  const inputBox = document.getElementById("userInput");
  const userInput = inputBox.value.trim();
  if (!userInput) return;

  addMessage(userInput, "user");
  inputBox.value = "";

  let endpoint = "";
  let payload = {};

  if (action === "notes") {
    // ✅ Use window.location.href for URL
    const notePayload = {
      url: window.location.href,
      note : userInput
    };

    try {
      const res = await fetch("http://localhost:8081/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(notePayload)
      });

      const data = await res.json();
      console.log("✅ Note saved:", data);
      addMessage("🗒️ Note saved to backend for this page!", "bot");
    } catch (err) {
      console.error("❌ Failed to save note:", err);
      addMessage("❌ Could not save note to backend.", "bot");
    }

    return;
  }

  if (action === "summarize") {
    endpoint = "http://localhost:8081/api/notes/summarize";
    payload = { text: userInput };
  } else if (action === "ask") {
    endpoint = "http://localhost:8081/api/notes/ask";
    payload = {
      context: "General AI assistant",
      question: userInput
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    console.log("📦 Response from backend:", data);
    const responseText = data.response || "⚠️ Empty response from server.";
    addMessage(responseText, "bot");
  } catch (err) {
    console.error("❌ Error from API:", err);
    addMessage("❌ Failed to connect to backend.", "bot");
  }
}

window.onload = function () {
  document.getElementById("summarizeBtn").onclick = () => handleAction("summarize");
  document.getElementById("askBtn").onclick = () => handleAction("ask");
  document.getElementById("notesBtn").onclick = () => handleAction("notes");
};
