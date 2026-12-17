import NotesViewerElement from "./components/notes-viewer.ts";

let notesViewer: NotesViewerElement = document.createElement("notes-viewer");
document.body.appendChild(notesViewer);

console.log(notesViewer.toJSON());