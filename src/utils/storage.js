const KEY = 'notes_app_v1';

export function loadNotes() {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return [];
        return JSON.parse(raw);
    } catch (e) {
        console.error('Failed to load notes', e);
        return [];
    }
}

export function saveNotes(notes) {
    try {
        localStorage.setItem(KEY, JSON.stringify(notes));
    } catch (e) {
        console.error('Failed to save notes', e);
    }
}
