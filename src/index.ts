import * as NoteModule from "./note-modules/note.ts";

let fileInput: HTMLInputElement = document.createElement("input");
fileInput.type = "file";
fileInput.accept = ".json";
document.body.appendChild(fileInput);

let notesViewer = document.createElement("div");
notesViewer.innerHTML = "<slot></slot>";
document.body.appendChild(notesViewer);

function addNotes(notes: NoteModule.Note[]) {
    notesViewer.innerHTML = "";

    for (let i = 0; i < notes.length; i++) {
        notesViewer.appendChild(NoteModule.generateElement(notes[i]));
    }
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

fileInput.onchange = () => {
    if (fileInput.files !== null) {
        readFile(fileInput.files[0], (error: string, result: string) => {
            if (error !== null) {
                throw error;
            }

            let notes = validateJSON(result);
            addNotes(notes);
        });
    }
};
