// Create a React component NoteCard
// Display a note inside a Bootstrap card with title and content
// Add an Edit button that switches the card to an editable form
// Add a Delete button that removes the note when clicked

import { useState } from "react";

function NoteCard({ note, deleteNote, editNote }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(note.title);
  const [editedContent, setEditedContent] = useState(note.content);

  const handleSave = () => {
    editNote(note.id, { title: editedTitle, content: editedContent });
    setIsEditing(false);
  };

  return (
    <div className="card mb-3">
      <div className="card-body">
        {isEditing ? (
          <>
            <input
              className="form-control mb-2"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
            />
            <textarea
              className="form-control mb-2"
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
            ></textarea>
            <button className="btn btn-success me-2" onClick={handleSave}>
              Save
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <h5 className="card-title">{note.title}</h5>
            <p className="card-text">{note.content}</p>
            <button
              className="btn btn-warning me-2"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="btn btn-danger"
              onClick={() => deleteNote(note.id)}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default NoteCard;
