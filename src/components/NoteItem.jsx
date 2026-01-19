export default function NoteItem({ note, setNotes, open }) {
  const togglePin = () =>
    setNotes(prev =>
      prev.map(n =>
        n.id === note.id ? { ...n, pinned: !n.pinned } : n
      )
    );

  const remove = () => {
  setNotes(prev => prev.filter(n => n.id !== note.id));
  setDeletedNote(note); // track last deleted
};

  return (
    <div
      className="note"
      style={{ background: note.bgColor, color: note.textColor }}
      onClick={() => open(note)}
    >
      <h3>{note.title}</h3>
      <small>{note.category}</small>

      <div className="actions">
        <button onClick={e => { e.stopPropagation(); togglePin(); }}>📌</button>
        <button onClick={e => { e.stopPropagation(); remove(); }}>🗑</button>
      </div>
    </div>
  );
}
