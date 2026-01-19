import NoteItem from "./NoteItem";

export default function NotesList({ notes, setNotes, open }) {
  return (
    <div className="notes">
      {notes.map(note => (
        <NoteItem
          key={note.id}
          note={note}
          setNotes={setNotes}
          open={open}
        />
      ))}
    </div>
  );
}
