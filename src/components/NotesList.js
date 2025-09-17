import React from 'react';
import NoteCard from './NoteCard';

export default function NotesList({ notes, onDelete, onUpdate, onTogglePin }) {
    if (!notes.length) return <p className="text-muted">No notes yet. Add one above.</p>;

    return (
        <div className="row g-3">
            {notes.map(note => (
                <div key={note.id} className="col-12 col-md-6 col-lg-4 d-flex">
                    <NoteCard note={note} onDelete={onDelete} onUpdate={onUpdate} onTogglePin={onTogglePin} />
                </div>
            ))}
        </div>
    );
}
