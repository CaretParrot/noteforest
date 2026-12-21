import NotesViewerElement from "./components/pages/notes-viewer.ts";
import NavBarElement from "./components/nav-bar.ts";
import SettingsViewerElement from "./components/pages/settings.ts";

let navBar: NavBarElement = document.createElement("nav-bar");
document.body.appendChild(navBar);

let notesViewer: NotesViewerElement = document.createElement("notes-viewer");
document.body.appendChild(notesViewer);

let settingsPage: SettingsViewerElement =
    document.createElement("settings-viewer");
settingsPage.settings.set("Hue", 270);
settingsPage.settings.set("Retention Increment", 1);
settingsPage.settings.set("Retention Decrement", -2);
document.body.appendChild(settingsPage);

navBar.pages.set("flashcards", notesViewer);
navBar.pages.set("settings", settingsPage);
