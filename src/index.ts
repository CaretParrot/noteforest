import * as NoteModule from "./note.ts";
import NotesViewer from "./components/notes-viewer.ts";

let fileInput = document.createElement("input");
fileInput.type = "file";
fileInput.accept = ".json";
document.body.appendChild(fileInput);

let notesViewer = document.createElement("notes-viewer");
document.body.appendChild(notesViewer);

function setupNotes(notesList: NoteModule.NoteElement[]): void {
    jumpToNote(notesList, 0);

    notesViewer.noteCount = notesList.length;
    notesViewer.currentNote = 0;
}

function addNotes(notes: object[]): NoteModule.NoteElement[] {
    let notesList = [];
    notesViewer.innerHTML = "";

    for (let i = 0; i < notes.length; i++) {
        let newElement = NoteModule.generateElement(notes[i]);
        notesViewer.appendChild(newElement);
        notesList.push(newElement);
    }

    return notesList;
}

function jumpToNote(notesList: NoteModule.NoteElement[], index: number) {
    for (let i = 0; i < notesList.length; i++) {
        notesList[i].style.display = "none";
    }

    notesList[index].style.display = "flex";
}

fileInput.onclick = () => {
    fileInput.value = "";
};

function readFile(file: File, callback: Function) {
    const reader = new FileReader();
    reader.onload = () => callback(null, reader.result);
    reader.onerror = (error) => callback(error, null);
    reader.readAsText(file);
}

fileInput.onchange = () => {
    if (fileInput.files !== null) {
        readFile(fileInput.files[0], (error: string, result: string) => {
            if (error !== null) {
                throw error;
            }
            
            let noteElements = addNotes(JSON.parse(result));
            setupNotes(noteElements);
            
            notesViewer.onclick = () => {
                jumpToNote(noteElements, notesViewer.currentNote);
            }
        });
    }
};
