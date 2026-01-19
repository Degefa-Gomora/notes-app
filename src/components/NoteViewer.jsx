import { useState } from "react";

export default function NoteViewer({ note, setNotes, close }) {
  const [comment, setComment] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [pin, setPin] = useState("");
if(note.locked && !pin){
  return (
    <div className="viewer-overlay">
      <div className="viewer">
        <h2>🔒 Enter PIN</h2>
        <input type="password" value={pin} onChange={e=>setPin(e.target.value)} />
        <button onClick={()=>{/* verify pin logic */}}>Unlock</button>
      </div>
    </div>
  )
}


  // Add comment
  const addComment = () => {
    if (!comment) return;

    setNotes(prev =>
      prev.map(n =>
        n.id === note.id
          ? {
              ...n,
              comments: [...n.comments, comment],
              updatedAt: Date.now()
            }
          : n
      )
    );

    setComment("");
  };

  // Save edits
  const saveEdit = () => {
    setNotes(prev =>
      prev.map(n =>
        n.id === note.id
          ? { ...n, title, content, updatedAt: Date.now() }
          : n
      )
    );
    setEditMode(false);
  };

  return (
    <div className="viewer-overlay">
      <div
        className="viewer"
        style={{ background: note.bgColor, color: note.textColor }}
      >
        <button className="close" onClick={close}>✖</button>

        {editMode ? (
          <>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Title"
            />
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Content"
            />
            <button onClick={saveEdit}>💾 Save</button>
            <button onClick={() => setEditMode(false)}>Cancel</button>
          </>
        ) : (
          <>
            <h2>{note.title}</h2>
            <p>{note.content}</p>
            <button onClick={() => setEditMode(true)}>✏️ Edit Note</button>
          </>
        )}

        <h4>Comments</h4>
        {note.comments.length === 0 && <small>No comments yet</small>}
        {note.comments.map((c, i) => (
          <div key={i} className="comment">{c}</div>
        ))}

        <textarea
          placeholder="Add comment..."
          value={comment}
          onChange={e => setComment(e.target.value)}
        />

        <button onClick={addComment}>Add Comment</button>
      </div>
    </div>
  );
}
