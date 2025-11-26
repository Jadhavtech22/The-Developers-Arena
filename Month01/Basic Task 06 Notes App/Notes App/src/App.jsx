import { useState, useEffect, useRef } from "react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import "./index.css";

const DEFAULT_CATEGORIES = ["General", "Work", "Personal", "Ideas"];

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes_v3");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [color, setColor] = useState("#fff59d");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("General");
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [sortType, setSortType] = useState("newest");
  const [listening, setListening] = useState(false);

  const recognitionRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("notes_v3", JSON.stringify(notes));
  }, [notes]);

  // Voice Recognition Setup
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.interimResults = false;

    rec.onresult = (e) => {
      const spoken = e.results[0][0].transcript;
      setText((t) => (t ? t + " " + spoken : spoken));
    };

    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
  }, []);

  function startVoice() {
    if (!recognitionRef.current) return alert("Voice not supported");
    setListening(true);
    recognitionRef.current.start();
  }

  function stopVoice() {
    recognitionRef.current?.stop();
    setListening(false);
  }

  function addNote() {
    if (!text.trim() && !title.trim()) return;

    const newNote = {
      id: Date.now(),
      title: title || "(No Title)",
      text,
      color,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      category,
      pinned: false,
      createdAt: new Date().toISOString()
    };

    setNotes((prev) => [newNote, ...prev]);
    setTitle("");
    setText("");
    setTags("");
    setColor("#fff59d");
    setCategory("General");
  }

  function deleteNote(id) {
    setNotes(notes.filter((n) => n.id !== id));
  }

  function togglePin(id) {
    setNotes(notes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)));
  }

  // PDF Export (NO BLUR, NO CUT)
  async function exportNoteAsPDF(noteId) {
    const el = document.getElementById("note-" + noteId);
    if (!el) return;

    const canvas = await html2canvas(el, {
      scale: 3,
      useCORS: true
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: canvas.width > canvas.height ? "landscape" : "portrait",
      unit: "px",
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
    pdf.save(`${noteId}.pdf`);
  }

  // Filtering + Searching
  let filtered = notes.filter((n) =>
    n.text.toLowerCase().includes(search.toLowerCase()) ||
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.tags.join(" ").toLowerCase().includes(search.toLowerCase())
  );

  if (filterCategory !== "All") {
    filtered = filtered.filter((n) => n.category === filterCategory);
  }

  // Sorting
  filtered = filtered.sort((a, b) => {
    if (sortType === "newest") return b.id - a.id;
    if (sortType === "oldest") return a.id - b.id;
    if (sortType === "pinned") return (b.pinned === a.pinned ? b.id - a.id : b.pinned ? 1 : -1);
    return 0;
  });

  return (
    <div className="app-container">
      <header className="topbar">
        <h1>Notes • Pro</h1>

        <div className="top-actions">
          <input
            type="search"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option>All</option>
            {DEFAULT_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>

          <select value={sortType} onChange={(e) => setSortType(e.target.value)}>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="pinned">Pinned First</option>
          </select>
        </div>
      </header>

      {/* Editor */}
      <section className="editor">
        <input
          className="note-title"
          placeholder="Title (optional)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="note-text"
          placeholder="Write your note..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        <div className="editor-controls">
          <div className="left-controls">
            <label className="color-label">
              Color: <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
            </label>

            <input
              className="tags-input"
              placeholder="Tags (comma separated)"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {DEFAULT_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="right-controls">
            <button className="voice" onClick={() => (listening ? stopVoice() : startVoice())}>
              {listening ? "Stop" : "Voice"}
            </button>

            <button className="add" onClick={addNote}>Add Note</button>
          </div>
        </div>
      </section>

      {/* Notes Grid */}
      <section className="grid">
        {filtered.length === 0 && <p className="empty">No notes to show</p>}

        {filtered.map((n) => (
          <article id={"note-" + n.id} key={n.id} className="note-card" style={{ background: n.color }}>
            <div className="note-head">
              <strong>{n.title}</strong>

              <div className="note-actions">
                <button onClick={() => togglePin(n.id)}>{n.pinned ? "📌" : "📍"}</button>
                <button onClick={() => exportNoteAsPDF(n.id)}>⤓</button>
                <button onClick={() => deleteNote(n.id)}>✖</button>
              </div>
            </div>

            <p className="note-text-display">{n.text}</p>

            <div className="note-meta">
              <span>{n.tags.map((t) => <em key={t}>#{t}</em>)}</span>
              <span>{n.category}</span>
              <span>{new Date(n.createdAt).toLocaleString()}</span>
            </div>
          </article>
        ))}
      </section>

      <footer className="footer">
        Built by Hemraj · Notes App PRO
      </footer>
    </div>
  );
}

export default App;
