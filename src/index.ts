import NotesViewerElement from "./components/pages/notes-viewer.ts";
import NavBarElement from "./components/nav-bar.ts";
import SettingsViewerElement from "./components/pages/settings-viewer.ts";

let navBar: NavBarElement = document.createElement("nav-bar");

document.body.appendChild(navBar);

let notesViewer: NotesViewerElement = document.createElement("notes-viewer");
document.body.appendChild(notesViewer);

let settingsPage: SettingsViewerElement = document.createElement("settings-viewer");

document.body.appendChild(settingsPage);

navBar.pages.set("flashcards", notesViewer);
navBar.pages.set("settings", settingsPage);