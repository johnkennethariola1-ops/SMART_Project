let sharedNotes = [];

function uploadNote() {
  const fileInput = document.getElementById("noteFile");
  const file = fileInput.files[0];

  if (!file) {
    alert("Please select a file to upload!");
    return;
  }

  const reader = new FileReader();

  reader.onload = function(e) {
    const content = e.target.result;
    sharedNotes.push({ name: file.name, content: content });
    displayNotes();
  };

  reader.readAsText(file); // Reads the file as text
}

function displayNotes() {
  const container = document.getElementById("sharedNotes");
  container.innerHTML = ""; // Clear existing notes

  sharedNotes.forEach((note, index) => {
    container.innerHTML += `
      <p><b>${note.name}</b></p>
      <pre>${note.content}</pre>
      <hr>
    `;
  });
}