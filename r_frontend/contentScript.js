if (!document.getElementById("web-helper-sidebar")) {
  const sidebar = document.createElement("div");
  sidebar.id = "web-helper-sidebar";
  sidebar.innerHTML = `
    <div id="web-helper-header">
      <span>Web Helper</span>
      <div class="web-helper-actions">
        <img src="${chrome.runtime.getURL('theme-icon.svg')}" alt="Toggle Theme" class="theme-icon" id="theme-toggle" title="Toggle Theme" />
        <button id="web-helper-close">✖</button>
      </div>
    </div>
    <textarea id="web-helper-textarea" placeholder="Type or paste here..."></textarea>
    
    <div class="web-helper-section">
      <input id="web-helper-question" type="text" placeholder="Ask a question..." />
      <button class="web-helper-btn" id="ask-btn">Ask</button>
    </div>

    <button class="web-helper-btn" id="summary-btn">Summarize</button>
    <button class="web-helper-btn" id="note-btn">Take Note</button>
    
    <button class="web-helper-icon-btn" id="copy-page-text" title="Copy Page Text">
      <span class="icon">📋</span>
    </button>
  `;
  document.body.appendChild(sidebar);

  const style = document.createElement("style");
  style.textContent = `
    #web-helper-sidebar {
      position: fixed;
      top: 0;
      right: 0;
      height: 100vh;
      width: 20vw;
      background-color: #f4f4f4;
      color: #000;
      box-shadow: -2px 0 5px rgba(0,0,0,0.1);
      padding: 16px;
      z-index: 999999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-family: Arial, sans-serif;
      transition: background-color 0.3s, color 0.3s;
    }

    #web-helper-sidebar.dark {
      background-color: #1e1e1e;
      color: #ffffff;
    }

    #web-helper-sidebar.dark textarea,
    #web-helper-sidebar.dark input {
      background-color: #2a2a2a;
      color: #ffffff;
      border: 1px solid #444;
    }

    #web-helper-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 18px;
      font-weight: bold;
    }

    .web-helper-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .theme-icon {
      width: 22px;
      height: 22px;
      cursor: pointer;
      object-fit: contain;
    }

    #web-helper-close {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      color: inherit;
    }

    .web-helper-btn {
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

    .web-helper-icon-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border: none;
      border-radius: 50%;
      background-color: #007bff;
      cursor: pointer;
      padding: 0;
    }

    .web-helper-icon-btn:hover {
      background-color: #0056b3;
    }

    .web-helper-icon-btn .icon {
      font-size: 20px;
      line-height: 1;
      color: white;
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

    body {
      margin-right: 20vw !important;
    }
  `;
  document.head.appendChild(style);

  // Close sidebar
  document.getElementById("web-helper-close").addEventListener("click", () => {
    sidebar.remove();
    document.body.style.marginRight = "0";
  });

  // Ask button logic (placeholder)
  document.getElementById("ask-btn").addEventListener("click", () => {
    const question = document.getElementById("web-helper-question").value;
    alert("You asked: " + question);
  });

  // Copy smart body content to textarea
  document.getElementById("copy-page-text").addEventListener("click", () => {
  // 1. Check for selected text
  let selectedText = window.getSelection().toString().trim();
  let content = "";

  if (selectedText.length > 0) {
    // ✅ If text is selected, use it
    content = selectedText;
  } else {
    // ❌ No selection: fallback to extracting main/largest visible content
    const mainEl = document.querySelector("main, article");
    if (mainEl) {
      content = mainEl.innerText;
    } else {
      const divs = Array.from(document.body.querySelectorAll("div")).filter(el => {
        const rect = el.getBoundingClientRect();
        return rect.width > 300 && rect.height > 100 && el.offsetParent !== null;
      });

      let largest = "";
      for (const div of divs) {
        const text = div.innerText.trim();
        if (text.length > largest.length) largest = text;
      }
      content = largest;
    }
  }

  // 2. Set content to textarea
  const textarea = document.getElementById("web-helper-textarea");
  textarea.value = content;

  // 3. Copy to clipboard
  navigator.clipboard.writeText(content).catch(err => {
    console.warn("Clipboard error:", err);
  });
});

  // Toggle bright/dark theme
  document.getElementById("theme-toggle").addEventListener("click", () => {
    sidebar.classList.toggle("dark");
  });
}
