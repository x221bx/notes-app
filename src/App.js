import React, { useState, useEffect, useMemo } from 'react';
import NoteForm from './components/NoteForm';
import NotesList from './components/NotesList';
import { loadNotes, saveNotes } from './utils/storage';

const THEME_KEY = 'notes_app_theme_v1';

function App() {
    const [notes, setNotes] = useState([]);
    const [theme, setTheme] = useState('light');
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState('pinned'); // pinned, newest, oldest

    useEffect(() => {
        const stored = loadNotes();
        if (stored) setNotes(stored);
        const storedTheme = localStorage.getItem(THEME_KEY) || 'light';
        setTheme(storedTheme);
        document.documentElement.setAttribute('data-theme', storedTheme);
    }, []);

    useEffect(() => {
        saveNotes(notes);
    }, [notes]);

    function addNote(note) {
        setNotes(prev => [note, ...prev]);
    }

    function deleteNote(id) {
        setNotes(prev => prev.filter(n => n.id !== id));
    }

    function updateNote(updated) {
        setNotes(prev => prev.map(n => n.id === updated.id ? updated : n));
    }

    function toggleTheme() {
        const next = theme === 'light' ? 'dark' : 'light';
        setTheme(next);
        localStorage.setItem(THEME_KEY, next);
        document.documentElement.setAttribute('data-theme', next);
    }

    function togglePin(id) {
        setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n));
    }

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        let list = notes.filter(n => !q || n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || (n.tags || []).some(t => t.toLowerCase().includes(q)));
        if (sort === 'newest') list = list.slice().sort((a, b) => b.createdAt - a.createdAt);
        else if (sort === 'oldest') list = list.slice().sort((a, b) => a.createdAt - b.createdAt);
        else list = list.slice().sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.createdAt - a.createdAt));
        return list;
    }, [notes, query, sort]);

    return (
        <div className="container py-4">
            <header className="mb-4 d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
                <div>
                    <h1 className="mb-0">Notes App</h1>
                    <small className="text-muted">Comfortable, fast, and focused note taking</small>
                </div>

                <div className="d-flex gap-2 align-items-center">
                    <input aria-label="search-notes" placeholder="Search notes, tags or content..." className="form-control form-control-sm" style={{ width: 260 }} value={query} onChange={e => setQuery(e.target.value)} />
                    <select aria-label="sort-notes" className="form-select form-select-sm" style={{ width: 140 }} value={sort} onChange={e => setSort(e.target.value)}>
                        <option value="pinned">Pinned / Newest</option>
                        <option value="newest">Newest</option>
                        <option value="oldest">Oldest</option>
                    </select>
                    <div className="d-flex align-items-center">
                        <div className="badge bg-secondary me-2">Total: {notes.length}</div>
                        <button className="btn btn-outline-primary btn-sm" onClick={toggleTheme} aria-pressed={theme === 'dark'}>
                            {theme === 'dark' ? 'Light' : 'Dark'}
                        </button>
                    </div>
                </div>
            </header>

            <NoteForm onAdd={addNote} />
            <hr />
            <NotesList notes={filtered} onDelete={deleteNote} onUpdate={updateNote} onTogglePin={togglePin} />
        </div>
    );
}

export default App;
