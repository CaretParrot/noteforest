import NotesViewerElement from "./components/notes-viewer.ts";
import * as NoteModule from "./note.ts";

let notesViewer: NotesViewerElement = document.createElement("notes-viewer");
document.body.appendChild(notesViewer);
