// Create a React component NotesList
// Display a list of NoteCard components
// Use Bootstrap grid: 3 columns on desktop (col-md-4), 1 column on mobile (col-12)
// If no notes exist, show a message "No notes yet"

import NoteCard from "./NoteCard";

function NotesList({ notes, deleteNote, editNote }) {
  if (notes.length === 0) {
    return <p>No notes yet</p>;
  }

  return (
    <div className="row">
      {notes.map((note) => (
        <div className="col-12 col-md-4" key={note.id}>
          <NoteCard note={note} deleteNote={deleteNote} editNote={editNote} />
        </div>
      ))}
    </div>
  );
}

export default NotesList;
