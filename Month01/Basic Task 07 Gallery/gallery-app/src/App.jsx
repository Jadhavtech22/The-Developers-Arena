// src/App.jsx
import React, { useState, useEffect, useRef } from "react";
import gallery from "./GalleryData";
import "./index.css";



function Lightbox({ item, onClose, onPrev, onNext }) {
  const ref = useRef();

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    }
    document.addEventListener("keydown", onKey);
    // focus trap simple
    ref.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  if (!item) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${item.title} preview`} onClick={onClose}>
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <button className="lb-close" aria-label="Close lightbox" onClick={onClose}>✖</button>
        <button className="lb-prev" aria-label="Previous" onClick={onPrev}>◀</button>
        <div tabIndex={-1} ref={ref} className="lb-media">
          <img src={item.src} alt={item.title} />
          <div className="lb-caption">{item.title}</div>
        </div>
        <button className="lb-next" aria-label="Next" onClick={onNext}>▶</button>
      </div>
    </div>
  );
}

export default function App() {
  const [items, setItems] = useState(gallery);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState(null);

  // reveal on scroll
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("reveal");
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".card").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);

  const cats = ["All", ...Array.from(new Set(gallery.map((g) => g.category)))];

  const filtered = items.filter((it) => {
    const matchesQuery = it.title.toLowerCase().includes(query.toLowerCase());
    const matchesCat = category === "All" ? true : it.category === category;
    return matchesQuery && matchesCat;
  });

  function openLightbox(idx) {
    setActive(filtered[idx]);
  }

  function closeLightbox() {
    setActive(null);
  }

  function prevLightbox() {
    const i = filtered.findIndex((f) => f.id === active.id);
    const prev = filtered[(i - 1 + filtered.length) % filtered.length];
    setActive(prev);
  }

  function nextLightbox() {
    const i = filtered.findIndex((f) => f.id === active.id);
    const next = filtered[(i + 1) % filtered.length];
    setActive(next);
  }

  return (
    <div className="gallery-app">
      <header className="header">
        <div className="brand">
          <h1>Gallery</h1>
          <p className="lead">Responsive, accessible React gallery</p>
        </div>

        <div className="controls" role="search" aria-label="Search and filter images">
          <input
            type="search"
            aria-label="Search images"
            placeholder="Search images..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)}>
            {cats.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </header>

      <main>
        <section className="grid" aria-live="polite">
          {filtered.map((it, idx) => (
            <figure key={it.id} className="card" tabIndex={0} aria-label={`${it.title}, ${it.category}`} onClick={() => openLightbox(idx)} onKeyDown={(e) => { if (e.key === "Enter") openLightbox(idx); }}>
              <img src={it.src} alt={it.title} loading="lazy" />
              <figcaption>
                <div className="title">{it.title}</div>
                <div className="meta">{it.category}</div>
              </figcaption>
            </figure>
          ))}
        </section>
      </main>

      <footer className="footer">
        <div>Built by Hemraj</div>
        <div><a href="/mnt/data/Hemraj new resume.pdf" download>Download resume</a></div>
      </footer>

      <Lightbox item={active} onClose={closeLightbox} onPrev={prevLightbox} onNext={nextLightbox} />
    </div>
  );
}
