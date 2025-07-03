document.addEventListener("DOMContentLoaded", () => {
  const selectedTextBox = document.getElementById("selected-text");
  const summarizeBtn = document.getElementById("summarize-btn");
  const summaryResult = document.getElementById("summary-result");
  const askBtn = document.getElementById("ask-btn");
  const questionInput = document.getElementById("question");
  const answerResult = document.getElementById("answer-result");
  const noteInput = document.getElementById("note-input");
  const saveNoteBtn = document.getElementById("save-note-btn");
  const closeBtn = document.getElementById("close-btn");

  // Load full text of the page
  selectedTextBox.value = document.body.innerText;

  closeBtn.addEventListener("click", () => {
    const iframe = window.frameElement;
    if (iframe) iframe.remove();
    document.body.style.marginRight = "0px";
  });

  summarizeBtn.addEventListener("click", () => {
    fetch("http://localhost:8081/api/notes/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: selectedTextBox.value })
    })
    .then(res => res.text())
    .then(summary => summaryResult.innerText = summary);
  });

  askBtn.addEventListener("click", () => {
    fetch("http://localhost:8081/api/notes/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        context: selectedTextBox.value,
        question: questionInput.value
      })
    })
    .then(res => res.text())
    .then(answer => answerResult.innerText = answer);
  });

  saveNoteBtn.addEventListener("click", () => {
    fetch("http://localhost:8081/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: window.location.href,
        note: noteInput.value
      })
    }).then(() => alert("Note saved!"));
  });
});
