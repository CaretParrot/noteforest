import NotesViewerElement from "./components/pages/notes-viewer.ts";
import NavBarElement from "./components/nav-bar.ts";
import SettingsViewerElement from "./components/pages/settings-viewer.ts";
import StatsViewerElement from "./components/pages/stats-viewer.ts";

const navBar: NavBarElement = document.createElement("nav-bar");

document.body.appendChild(navBar);

const notesViewer: NotesViewerElement = document.createElement("notes-viewer");
document.body.appendChild(notesViewer);

const settingsPage: SettingsViewerElement =
    document.createElement("settings-viewer");
document.body.appendChild(settingsPage);

notesViewer.settingsLink = settingsPage;

const statsPage: StatsViewerElement = document.createElement("stats-viewer");
document.body.appendChild(statsPage);

navBar.pages.set("Flashcards", notesViewer);
navBar.pages.set("Settings", settingsPage);
navBar.pages.set("Stats", statsPage);
