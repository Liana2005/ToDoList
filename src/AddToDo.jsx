import { useState } from "react";

export default function AddToDo({ onAdd }) {
  const [text, setText] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) {
      setErr("Please write something");
      return;
    }

    onAdd(text);
    setText("");
    setErr("");
  };

  return (
    <form onSubmit={handleSubmit} className="input-group">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />
      <button>Add</button>

      {err && <p className="error">{err}</p>}
    </form>
  );
}