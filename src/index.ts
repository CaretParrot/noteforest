import NotesViewer from "./components/notes-viewer.ts";
import FlashcardNote from "./components/flashcard-note.ts";
import * as NoteModule from "./note-modules/note.ts";

let fileInput: HTMLInputElement = document.createElement("input");
fileInput.type = "file";
fileInput.accept = ".json";
document.body.appendChild(fileInput);

let notesViewer: NotesViewer = document.createElement("notes-viewer");
document.body.appendChild(notesViewer);

fileInput.onclick = () => {
    fileInput.value = "";
};

fileInput.onchange = () => {
    if (fileInput.files !== null) {
        readFile(fileInput.files[0], (error: string, result: string) => {
            if (error !== null) {
                throw error;
            }

            let notes = validateJSON(result);
            console.log(notes);
        });
    }
};

function readFile(file: File, callback: Function) {
    const reader = new FileReader();
    reader.onload = () => callback(null, reader.result);
    reader.onerror = (error) => callback(error, null);
    reader.readAsText(file);
}

function validateJSON(notes: string): NoteModule.Note[] {
    try {
        let json = JSON.parse(notes);

        let parsedNotes: NoteModule.Note[] = [];

        for (let i = 0; i < json.length; i++) {
            parsedNotes.push(NoteModule.formatObject(json[i]));
        }

        return parsedNotes;
    } catch (error) {
        throw error;
    }
}
