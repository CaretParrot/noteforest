import { type Note } from "./note.ts";

export type Flashcard = {
    term: string;
    definition: string;
    details?: string[];
    children?: Note[];
};

export function formatObject(object: any): Flashcard {
    try {
        return {
            term: object.term,
            definition: object.definition,
            details: object.details,
            children: object.children,
        } as Flashcard;
    } catch (error) {
        throw error;
    }
}
