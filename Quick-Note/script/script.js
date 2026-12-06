
// Add a new note
function addNote() {
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();

    if (title === "" || content === "") {
        alert("Please enter title and content.");
        return;
    }

    fetch("/notes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: title,
            content: content
        })
    })
    .then(response => response.json())
    .then(() => {
        document.getElementById("title").value = "";
        document.getElementById("content").value = "";
        loadNotes();
    });
}


// Display all notes
function displayNote(note) {
    const container = document.getElementById("notesContainer");

    const noteDiv = document.createElement("div");
    noteDiv.className = "note";

    const heading = document.createElement("h3");
    heading.textContent = note.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = note.content;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    editButton.onclick = function() {
        editNote(note.id, note.title, note.content);
    };

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.onclick = function() {
        deleteNote(note.id);
    };

    noteDiv.appendChild(heading);
    noteDiv.appendChild(paragraph);
    noteDiv.appendChild(editButton);
    noteDiv.appendChild(deleteButton);

    container.appendChild(noteDiv);
}


// Edit an existing note
function editNote(id, oldTitle, oldContent) {
    const newTitle = prompt("Enter new title:", oldTitle);

    if (newTitle === null) {
        return;
    }

    const newContent = prompt("Enter new content:", oldContent);

    if (newContent === null) {
        return;
    }

    if (newTitle.trim() === "" || newContent.trim() === "") {
        alert("Title and content cannot be empty.");
        return;
    }

    fetch("/notes/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: newTitle.trim(),
            content: newContent.trim()
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Could not update note");
        }

        return response.json();
    })
    .then(() => {
        alert("Note updated successfully!");
        loadNotes();
    })
    .catch(error => {
        console.log(error);
        alert("Error updating note.");
    });
}


// Delete a note
function deleteNote(id) {
    fetch("/notes/" + id, {
        method: "DELETE"
    })
    .then(() => {
        loadNotes();
    });
}


// Load notes from database
function loadNotes() {
    fetch("/notes")
    .then(response => response.json())
    .then(notes => {
        const container = document.getElementById("notesContainer");
        container.innerHTML = "";

        notes.forEach(note => {
            displayNote(note);
        });
    });
}


// Load notes when page opens
loadNotes();
