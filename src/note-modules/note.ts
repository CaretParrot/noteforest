import * as FlashcardModule from "./flashcard";
import * as FormulaModule from "./formula";
import * as ProcessModule from "./process";

export type Note = FlashcardModule.Flashcard | FormulaModule.Formula | ProcessModule.Process;

export function formatObject(object: any): Note {
    switch (object.type) {
        case "flashcard":
            return FlashcardModule.formatObject(object);
        case "process":
            return ProcessModule.formatObject(object);
        case "formula":
            return FormulaModule.formatObject(object);
        default:
            throw "ERROR: Unknown note type detected.";
    }
}