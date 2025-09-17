// Write Jest + React Testing Library tests for addNote, deleteNote, editNote
// Test adding valid and empty notes
// Test deleting a note
// Test editing a note

import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("adds a new note", () => {
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/note title/i), {
    target: { value: "Test Title" },
  });
  fireEvent.change(screen.getByPlaceholderText(/note content/i), {
    target: { value: "Test Content" },
  });
  fireEvent.click(screen.getByText(/add note/i));
  expect(screen.getByText("Test Title")).toBeInTheDocument();
  expect(screen.getByText("Test Content")).toBeInTheDocument();
});

test("does not add empty note", () => {
  render(<App />);
  fireEvent.click(screen.getByText(/add note/i));
  expect(screen.getByText(/cannot be empty/i)).toBeInTheDocument();
});

test("deletes a note", () => {
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/note title/i), {
    target: { value: "To Delete" },
  });
  fireEvent.change(screen.getByPlaceholderText(/note content/i), {
    target: { value: "Delete me" },
  });
  fireEvent.click(screen.getByText(/add note/i));
  fireEvent.click(screen.getByText(/delete/i));
  expect(screen.queryByText("To Delete")).not.toBeInTheDocument();
});

test("edits a note", () => {
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/note title/i), {
    target: { value: "Original" },
  });
  fireEvent.change(screen.getByPlaceholderText(/note content/i), {
    target: { value: "Original Content" },
  });
  fireEvent.click(screen.getByText(/add note/i));
  fireEvent.click(screen.getByText(/edit/i));
  const titleInput = screen.getByDisplayValue("Original");
  fireEvent.change(titleInput, { target: { value: "Updated" } });
  fireEvent.click(screen.getByText(/save/i));
  expect(screen.getByText("Updated")).toBeInTheDocument();
});
