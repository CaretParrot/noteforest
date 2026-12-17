import FlashcardNoteElement from "./components/flashcard-note.ts";
import FormulaNoteElement from "./components/formula-note.ts";
import ProcessNoteElement from "./components/process-note.ts";

export type NoteElement =
    FlashcardNoteElement | ProcessNoteElement | FormulaNoteElement;

const UNKNOWN_NOTE_TYPE = "ERROR: Unknown note type detected.";

export const FLASHCARD_TYPE_NAME = "flashcard";
export const PROCESS_TYPE_NAME = "process";
export const FORMULA_TYPE_NAME = "formula";

export function generateElement(object: { [key: string]: any }): NoteElement {
    switch (object.type) {
        case FLASHCARD_TYPE_NAME:
            return FlashcardNoteElement.generateElement(
                object.term,
                object.definition,
                object.details
            );
        case PROCESS_TYPE_NAME:
            return ProcessNoteElement.generateElement(
                object.title,
                object.steps
            );
        case FORMULA_TYPE_NAME:
            return FormulaNoteElement.generateElement(
                object.title,
                object.formula,
                object.criteria
            );
        default:
            throw UNKNOWN_NOTE_TYPE;
    }
}
