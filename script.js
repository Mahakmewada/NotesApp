const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");

// Load notes from localStorage
function showNotes() {
    const savedNotes = JSON.parse(localStorage.getItem("notes") || "[]");
    notesContainer.innerHTML = "";

    savedNotes.forEach(text => {
        createNote(text);
    });
}

// Save notes to localStorage
function updateStorage() {
    const notes = document.querySelectorAll(".input-box");
    const notesData = [];
    notes.forEach(note => {
        notesData.push(note.innerText);
    });
    localStorage.setItem("notes", JSON.stringify(notesData));
}

// Function to create a note element
function createNote(text = "") {
    const note = document.createElement("p");
    note.className = "input-box";
    note.setAttribute("contenteditable", "true");
    note.innerText = text;

    const delBtn = document.createElement("img");
    delBtn.src = "images/delete.png";
    delBtn.alt = "Delete";
    note.appendChild(delBtn);

    notesContainer.appendChild(note);

    // Delete note
    delBtn.addEventListener("click", () => {
        note.remove();
        updateStorage();
    });

    // Update localStorage on typing
    note.addEventListener("input", updateStorage);

    // Enter key adds line break
    note.addEventListener("keydown", e => {
        if(e.key === "Enter") {
            document.execCommand("insertLineBreak");
            e.preventDefault();
        }
    });
}

// Event to create new note
createBtn.addEventListener("click", () => {
    createNote();
    updateStorage();
});

// Initialize notes on page load
showNotes();
