if (!document.getElementById("smart-chat-panel")) {
  const container = document.createElement("div");
  container.id = "smart-chat-panel";
  container.style.position = "fixed";
  container.style.top = "0";
  container.style.right = "0";
  container.style.width = "400px";
  container.style.height = "100%";
  container.style.zIndex = "999999";
  container.style.backgroundColor = "#fff";
  container.style.borderLeft = "1px solid #ccc";
  container.style.boxShadow = "-2px 0 5px rgba(0,0,0,0.1)";
  container.innerHTML = `
    <div style="padding: 10px; background: #333; color: white;">Smart Chat Assistant</div>
    <div id="chat-window" style="padding: 10px; height: 80%; overflow-y: auto;"></div>
    <div style="padding: 10px;">
      <input type="text" id="chat-input" placeholder="Ask something..." style="width: 80%;">
      <button id="ask-button">Ask</button>
    </div>
  `;

  document.body.appendChild(container);

  // Handle ask button
  document.getElementById("ask-button").onclick = async () => {
    const input = document.getElementById("chat-input").value;
    const response = await fetch("http://localhost:8081/api/notes/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        context: localStorage.getItem("context") || "",
        question: input,
      }),
    });
    const data = await response.json();
    document.getElementById("chat-window").innerHTML += `<div><b>You:</b> ${input}</div><div><b>AI:</b> ${data.response}</div>`;
    localStorage.setItem("context", input); // Save context (or response) if needed
    document.getElementById("chat-input").value = "";
  };
}
