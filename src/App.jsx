import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";

import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";
import NoteViewer from "./components/NoteViewer";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ThemeToggle from "./components/ThemeToggle";

import "./App.css";

export default function App() {
  const [notes, setNotes] = useLocalStorage("notes", []);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [dark, setDark] = useLocalStorage("theme", false);
  const [activeNote, setActiveNote] = useState(null); // ✅ correct place
  const [deletedNote, setDeletedNote] = useState(null);
  const filteredNotes = notes
    .filter(
      n =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.content.toLowerCase().includes(search.toLowerCase())
    )
    .filter(n => category === "All" || n.category === category)
    .sort((a, b) => b.pinned - a.pinned || b.updatedAt - a.updatedAt);

  return (
    <div className={dark ? "app dark" : "app"}>
      <header>
  <h1>📒 Notes</h1>
  <ThemeToggle dark={dark} setDark={setDark} />
  <button onClick={() => {
    const dataStr = JSON.stringify(notes, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "notes_backup.json";
    link.click();
  }}>📤 Export</button>

  <input
    type="file"
    accept="application/json"
    onChange={e => {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = evt => {
        const imported = JSON.parse(evt.target.result);
        setNotes(imported);
      };
      reader.readAsText(file);
    }}
  />
</header>

      <SearchBar setSearch={setSearch} />
      <CategoryFilter setCategory={setCategory} />

      <NoteForm notes={notes} setNotes={setNotes} />
    {deletedNote && (
  <div className="undo-toast">
    <span>Note deleted</span>
    <button
      onClick={() => {
        setNotes(prev => [deletedNote, ...prev]);
        setDeletedNote(null);
      }}
    >
      Undo
    </button>
    <button onClick={() => setDeletedNote(null)}>✖</button>
  </div>
)}
      <NotesList
        notes={filteredNotes}
        setNotes={setNotes}
        open={setActiveNote}
      />

      {activeNote && (
        <NoteViewer
          note={activeNote}
          setNotes={setNotes}
          close={() => setActiveNote(null)}
        />
      )}
    </div>
  );
}
