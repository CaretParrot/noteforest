import {
    FlashcardNoteElement,
    FLASHCARD_TYPE_NAME,
} from "./components/flashcard-note.ts";
import {
    FormulaNoteElement,
    FORMULA_TYPE_NAME,
} from "./components/formula-note.ts";
import {
    ProcessNoteElement,
    PROCESS_TYPE_NAME,
} from "./components/process-note.ts";

export type NoteElement =
    FlashcardNoteElement | ProcessNoteElement | FormulaNoteElement;

const UNKNOWN_NOTE_TYPE = "ERROR: Unknown note type detected.";

export function generateElement(object: { [key: string]: any }): NoteElement {
    switch (object.type) {
        case FLASHCARD_TYPE_NAME:
            return FlashcardNoteElement.generateElement(
                object.term,
                object.definition,
                object.details,
                object.retention
            );
        case PROCESS_TYPE_NAME:
            return ProcessNoteElement.generateElement(
                object.title,
                object.steps,
                object.retention
            );
        case FORMULA_TYPE_NAME:
            return FormulaNoteElement.generateElement(
                object.title,
                object.formula,
                object.criteria,
                object.retention
            );
        default:
            throw UNKNOWN_NOTE_TYPE;
    }
}
