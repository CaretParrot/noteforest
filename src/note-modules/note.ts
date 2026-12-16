import * as FlashcardModule from "./flashcard";
import * as FormulaModule from "./formula";
import * as ProcessModule from "./process";

export type Note =
    FlashcardModule.Flashcard | FormulaModule.Formula | ProcessModule.Process;

export function formatObject(object: any): Note {
    switch (object.type) {
        case "flashcard":
            return FlashcardModule.formatObject(object) as FlashcardModule.Flashcard;
        case "process":
            return ProcessModule.formatObject(object) as ProcessModule.Process;
        case "formula":
            return FormulaModule.formatObject(object) as FormulaModule.Formula;
        default:
            throw "ERROR: Unknown note type detected.";
    }
}
