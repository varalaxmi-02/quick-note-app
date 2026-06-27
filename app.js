async function loadNotes() {
    const response = await fetch("/notes");
    const notes = await response.json();

    const container = document.getElementById("notesContainer");
    container.innerHTML = "";

    notes.forEach(note => {
        const div = document.createElement("div");
        div.className = "note";
        div.textContent = note.content;
        container.appendChild(div);
    });
}

async function saveNote() {
    const input = document.getElementById("noteInput");
    const content = input.value.trim();

    if (!content) {
        alert("Please enter a note");
        return;
    }

    const response = await fetch("/notes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            content: content
        })
    });

    if (response.ok) {
        input.value = "";
        loadNotes();
    } else {
        alert("Failed to save note");
    }
}

loadNotes();