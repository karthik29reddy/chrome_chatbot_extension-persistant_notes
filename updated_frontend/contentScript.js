if (!document.getElementById("web-helper-sidebar")) {
  const sidebar = document.createElement("div");
  sidebar.id = "web-helper-sidebar";
  sidebar.innerHTML = `
    <div id="web-helper-header">
      <span>Web Helper</span>
      <button id="web-helper-close">✖</button>
    </div>
    <textarea id="web-helper-textarea" placeholder="Type or paste here..."></textarea>

    <div class="web-helper-section">
      <input id="web-helper-question" type="text" placeholder="Ask a question..." />
      <button class="web-helper-btn" id="ask-btn">Ask</button>
    </div>

    <button class="web-helper-btn" id="summarize-btn">Summarize</button>
    <button class="web-helper-btn" id="save-note-btn">Take Note</button>
    <button class="web-helper-btn" id="copy-page-text" title="Copy Page Text">Copy Page Text</button>
    <button class="web-helper-btn" id="view-notes">📚 View Notes</button>
    <div id="note-history" class="note-history-container"></div>
    <div id="web-helper-resizer"></div>
  `;
  document.body.appendChild(sidebar);

  document.body.style.marginRight = "300px";

  // Inject styles
  const style = document.createElement("style");
  style.textContent = `
    #web-helper-sidebar {
      position: fixed;
      top: 0;
      right: 0;
      height: 100vh;
      width: 300px;
      background-color: #f4f4f4;
      color: #000;
      box-shadow: -2px 0 5px rgba(0,0,0,0.1);
      padding: 16px;
      z-index: 999999;
      display: flex;
      flex-direction: column;
      font-family: Arial, sans-serif;
      overflow-y: auto;
    }

    #web-helper-resizer {
      position: absolute;
      top: 0;
      left: -5px;
      width: 10px;
      height: 100%;
      cursor: ew-resize;
      z-index: 1000000;
    }

    #web-helper-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 18px;
      font-weight: bold;
    }

    #web-helper-close {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
    }

    .web-helper-btn {
      margin-top: 6px;
      padding: 10px;
      font-size: 14px;
      border: none;
      border-radius: 6px;
      background-color: #007bff;
      color: white;
      cursor: pointer;
    }

    .web-helper-btn:hover {
      background-color: #0056b3;
    }

    #web-helper-textarea {
      width: 100%;
      height: 100px;
      resize: vertical;
      padding: 10px;
      font-size: 14px;
    }

    .web-helper-section {
      display: flex;
      gap: 6px;
      align-items: center;
    }

    #web-helper-question {
      flex-grow: 1;
      padding: 8px;
      font-size: 14px;
    }

    .note-history-container {
      margin-top: 10px;
      padding: 8px;
      background-color: #fff;
      border-radius: 6px;
      max-height: 200px;
      overflow-y: auto;
    }
  `;
  document.head.appendChild(style);

  // Close sidebar
  document.getElementById("web-helper-close").addEventListener("click", () => {
    sidebar.remove();
    document.body.style.marginRight = "0";
  });

  // 🧠 Event Listeners for Buttons
  document.getElementById("ask-btn").addEventListener("click", async () => {
    const question = document.getElementById("web-helper-question").value;
    const context = document.getElementById("web-helper-textarea").value;
    const res = await fetch("http://localhost:8081/api/notes/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ context, question })
    });
    const data = await res.json();
    alert("Answer: " + data.response);
  });
  //Copy page text
  document.getElementById("copy-page-text").addEventListener("click", () => {
  let selectedText = window.getSelection().toString().trim();

  let textToCopy = selectedText || document.body.innerText;

  // Copy to clipboard
    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        alert("Copied text successfully!");
        document.getElementById("web-helper-textarea").value = textToCopy;
      })
      .catch(err => {
        console.error("Failed to copy text:", err);
        alert("Failed to copy text.");
      });
  });

  document.getElementById("summarize-btn").addEventListener("click", async () => {
    const text = document.getElementById("web-helper-textarea").value;
    const res = await fetch("http://localhost:8081/api/notes/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });
    const data = await res.json();
    alert("Summary: " + data.response);
  });

  document.getElementById("save-note-btn").addEventListener("click", async () => {
    const note = document.getElementById("web-helper-textarea").value;
    const url = window.location.href;
    await fetch("http://localhost:8081/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ note, url })
    });
    alert("Note saved!");
  });

  document.getElementById("view-notes").addEventListener("click", async () => {
    const url = window.location.href;
    const res = await fetch(`http://localhost:8081/api/notes?url=${encodeURIComponent(url)}`);
    const notes = await res.json();
    const container = document.getElementById("note-history");
    container.innerHTML = "";

    notes.forEach(noteObj => {
      const div = document.createElement("div");
      div.className = "note-item";
      div.innerHTML = `
        <textarea>${noteObj.note}</textarea>
        <button data-id="${noteObj.id}" class="update-note">✏️ Update</button>
        <button data-id="${noteObj.id}" class="delete-note">🗑 Delete</button>
      `;
      container.appendChild(div);
    });

    // Add event listeners for update/delete
    document.querySelectorAll(".update-note").forEach(btn =>
      btn.addEventListener("click", async (e) => {
        const id = btn.getAttribute("data-id");
        const newNote = btn.previousElementSibling.value;
        await fetch(`http://localhost:8081/api/notes/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ note: newNote, url })
        });
        alert("Note updated!");
      })
    );

    document.querySelectorAll(".delete-note").forEach(btn =>
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-id");
        await fetch(`http://localhost:8081/api/notes/${id}`, {
          method: "DELETE"
        });
        alert("Note deleted!");
        btn.parentElement.remove();
      })
    );
  });

  // 🧱 Resizer logic
  const resizer = document.getElementById("web-helper-resizer");
  let isResizing = false;

  resizer.addEventListener("mousedown", function (e) {
    isResizing = true;
    document.body.style.cursor = "ew-resize";
    e.preventDefault();
  });

  document.addEventListener("mousemove", function (e) {
    if (!isResizing) return;
    const newWidth = window.innerWidth - e.clientX;
    if (newWidth > 250 && newWidth < 600) {
      sidebar.style.width = `${newWidth}px`;
      document.body.style.marginRight = `${newWidth}px`;
    }
  });

  document.addEventListener("mouseup", function () {
    if (isResizing) {
      isResizing = false;
      document.body.style.cursor = "default";
    }
  });
}
