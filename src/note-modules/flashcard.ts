import FlashcardNoteElement from "../components/flashcard-note.ts";
import { type Note } from "./note.ts";

export type Flashcard = {
    type: string;
    term: string;
    definition: string;
    details?: string[];
    children?: Note[];
};

export const FLASHCARD_TYPE_NAME = "flashcard";

export function formatObject(object: any): Flashcard {
    try {
        return {
            type: object.type,
            term: object.term,
            definition: object.definition,
            details: object.details,
            children: object.children,
        } as Flashcard;
    } catch (error) {
        throw error;
    }
}

export function generateElement(note: Flashcard): FlashcardNoteElement {
    let newFlashcard = document.createElement("flashcard-note");

    newFlashcard.term = note.term;
    newFlashcard.definition = note.definition;
    newFlashcard.details = note.details;
    newFlashcard.flipped = false;

    return newFlashcard;
}
