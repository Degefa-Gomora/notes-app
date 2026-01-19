import { useState } from "react";

export default function NoteForm({ notes, setNotes }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Personal");
  const [bgColor, setBgColor] = useState("#ffffff");
const [textColor, setTextColor] = useState("#000000");


  const addNote = () => {
    if (!title || !content) return;

    setNotes([
{
  id: Date.now(),
  title,
  content,
  category,
  pinned: false,
  bgColor: "#ffffff",
  textColor: "#000000",
  comments: [],
  createdAt: Date.now(),
  updatedAt: Date.now(),
  bgColor,
textColor,
},
      ...notes
    ]);

    setTitle("");
    setContent("");
  };

  return (
    <div className="note-form">
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Write note..." value={content} onChange={e => setContent(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option>Work</option>
        <option>Study</option>
        <option>Personal</option>
      </select>
      <label>Background</label>
<input type="color" value={bgColor} onChange={e => setBgColor(e.target.value)} />

<label>Text</label>
<input type="color" value={textColor} onChange={e => setTextColor(e.target.value)} />

      <button onClick={addNote}>Add Note</button>
    </div>
  );
}
