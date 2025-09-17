import React, { useState } from 'react';

export default function NoteCard({ note, onDelete, onUpdate }) {
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);
    const [error, setError] = useState('');

    function handleSave() {
        if (!title.trim() || !content.trim()) {
            setError('Title and content are required');
            return;
        }
        onUpdate({ ...note, title: title.trim(), content: content.trim() });
        setEditing(false);
        setError('');
    }

    return (
        <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column">
                {editing ? (
                    <>
                        {error && <div className="alert alert-danger">{error}</div>}
                        <input aria-label="edit-title" className="form-control mb-2" value={title} onChange={e => setTitle(e.target.value)} />
                        <textarea aria-label="edit-content" className="form-control mb-2" rows={3} value={content} onChange={e => setContent(e.target.value)} />
                        <div className="d-flex justify-content-between">
                            <button className="btn btn-sm btn-success" onClick={handleSave} aria-label={`save-${note.id}`}>Save</button>
                            <button className="btn btn-sm btn-secondary" onClick={() => { setEditing(false); setTitle(note.title); setContent(note.content); setError(''); }} aria-label={`cancel-${note.id}`}>Cancel</button>
                        </div>
                    </>
                ) : (
                    <>
                        <h5 className="card-title">{note.title}</h5>
                        <p className="card-text">{note.content}</p>
                        <div className="mt-auto d-flex justify-content-between align-items-center">
                            <div>
                                <small className="text-muted">{new Date(note.createdAt).toLocaleString()}</small>
                                {note.tags && note.tags.length > 0 && (
                                    <div className="mt-1">
                                        {note.tags.map(t => <span key={t} className="badge bg-light text-dark me-1">{t}</span>)}
                                    </div>
                                )}
                            </div>
                            <div className="d-flex align-items-center">
                                <button className={`btn btn-sm me-2 ${note.pinned ? 'btn-warning' : 'btn-outline-secondary'}`} onClick={() => onTogglePin && onTogglePin(note.id)} aria-label={`pin-${note.id}`}>
                                    {note.pinned ? 'Pinned' : 'Pin'}
                                </button>
                                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => setEditing(true)} aria-label={`edit-${note.id}`}>Edit</button>
                                <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(note.id)} aria-label={`delete-${note.id}`}>Delete</button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
