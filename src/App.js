// Create the main App component
// Import NoteForm and NotesList
// Manage notes state with useState
// Implement addNote, deleteNote, editNote functions
// Persist notes to localStorage
// Show a header with "Notes App" and a counter of total notes
// Use Bootstrap for layout

import { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => {
    const newNote = { id: Date.now(), ...note };
    setNotes([newNote, ...notes]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const editNote = (id, updatedNote) => {
    setNotes(notes.map((note) => (note.id === id ? { ...note, ...updatedNote } : note)));
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">
        Notes App <span className="badge bg-secondary">{notes.length}</span>
      </h1>
      <NoteForm addNote={addNote} />
      <NotesList notes={notes} deleteNote={deleteNote} editNote={editNote} />
    </div>
  );
}

export default App;
