import FlashcardNoteElement from "../components/flashcard-note.ts";
import FormulaNoteElement from "../components/formula-note.ts";
import ProcessNoteElement from "../components/process-note.ts";
import * as FlashcardModule from "./flashcard.ts";
import * as FormulaModule from "./formula.ts";
import * as ProcessModule from "./process.ts";

export type Note =
    FlashcardModule.Flashcard | FormulaModule.Formula | ProcessModule.Process;

export type NoteElement =
    FlashcardNoteElement | ProcessNoteElement | FormulaNoteElement;

const UNKNOWN_NOTE_TYPE = "ERROR: Unknown note type detected.";

export function formatObject(object: any): Note {
    switch (object.type) {
        case FlashcardModule.FLASHCARD_TYPE_NAME:
            return FlashcardModule.formatObject(
                object
            ) as FlashcardModule.Flashcard;
        case ProcessModule.PROCESS_TYPE_NAME:
            return ProcessModule.formatObject(object) as ProcessModule.Process;
        case FormulaModule.FORMULA_TYPE_NAME:
            return FormulaModule.formatObject(object) as FormulaModule.Formula;
        default:
            throw UNKNOWN_NOTE_TYPE;
    }
}

export function generateElement(note: Note): NoteElement {
    switch (note.type) {
        case FlashcardModule.FLASHCARD_TYPE_NAME:
            return FlashcardModule.generateElement(
                note as FlashcardModule.Flashcard
            );
        case ProcessModule.PROCESS_TYPE_NAME:
            return ProcessModule.generateElement(note as ProcessModule.Process);
        case FormulaModule.FORMULA_TYPE_NAME:
            return FormulaModule.generateElement(note as FormulaModule.Formula);
        default:
            throw UNKNOWN_NOTE_TYPE;
    }
}
