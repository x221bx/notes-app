import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function NoteForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const [tags, setTags] = useState('');

    const DRAFT_KEY = 'notes_app_draft_v1';

    // load draft
    React.useEffect(() => {
        try {
            const raw = localStorage.getItem(DRAFT_KEY);
            if (raw) {
                const d = JSON.parse(raw);
                setTitle(d.title || '');
                setContent(d.content || '');
                setTags(d.tags || '');
            }
        } catch (e) { }
    }, []);

    // autosave draft
    React.useEffect(() => {
        const timeout = setTimeout(() => {
            const draft = { title, content, tags };
            localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
        }, 500);
        return () => clearTimeout(timeout);
    }, [title, content, tags]);

    function handleSubmit(e) {
        e.preventDefault();
        if (!title.trim() || !content.trim()) {
            setError('Title and content are required');
            return;
        }
        const note = { id: uuidv4(), title: title.trim(), content: content.trim(), createdAt: Date.now(), tags: tags.split(',').map(t => t.trim()).filter(Boolean), pinned: false };
        onAdd(note);
        setTitle('');
        setContent('');
        setTags('');
        setError('');
        localStorage.removeItem(DRAFT_KEY);
    }

    return (
        <form onSubmit={handleSubmit} className="mb-3" aria-label="add-note-form">
            {error && <div className="alert alert-danger" role="alert">{error}</div>}
            <div className="mb-2">
                <label htmlFor="note-title" className="form-label">Title</label>
                <input id="note-title" className="form-control" value={title} onChange={e => setTitle(e.target.value)} aria-required="true" />
            </div>
            <div className="mb-2">
                <label htmlFor="note-content" className="form-label">Content</label>
                <textarea id="note-content" className="form-control" rows={3} value={content} onChange={e => setContent(e.target.value)} aria-required="true" />
                <div className="form-text text-end">{content.length} characters</div>
            </div>
            <div className="mb-2">
                <label htmlFor="note-tags" className="form-label">Tags (comma separated)</label>
                <input id="note-tags" className="form-control" value={tags} onChange={e => setTags(e.target.value)} placeholder="ideas, personal" />
            </div>
            <div className="d-flex gap-2">
                <button className="btn btn-primary">Add Note</button>
                <button type="button" className="btn btn-outline-secondary" onClick={() => { setTitle(''); setContent(''); setTags(''); localStorage.removeItem(DRAFT_KEY); }}>Clear Draft</button>
            </div>
        </form>
    );
}
