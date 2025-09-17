# Notes App

Simple React Notes App with add, edit, delete and localStorage persistence.

Quick start (PowerShell):

```powershell
cd "d:\course\ITI\Ahmed zain Ahmed\Ai\notes-app"
npm install
npm start
```

Run tests:

```powershell
npm test -- --watchAll=false
```

Notes:
- Uses Bootstrap for quick styling.
- Data persists to localStorage under key `notes_app_v1`.
 - Theme: App supports Light and Dark themes. Use the "Switch to Dark" / "Switch to Light" button in the header. Theme selection persists to localStorage.
 - Accessibility: form fields have labels and aria attributes for improved screen-reader support.
 - New features: Search, sort (pinned/newest/oldest), tags, pin/unpin notes, autosave draft for the form, character counter.
 - Tags: add comma-separated tags in the form and search by tag or content.
