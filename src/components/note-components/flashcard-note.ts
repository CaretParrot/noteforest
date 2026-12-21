import { html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { AbstractNoteElement } from "./abstract-note";
import NotesViewerElement, { type NoteType } from "../pages/notes-viewer";

export const FLASHCARD_TYPE_NAME = "flashcard";

export type FlashcardType = {
    type: string;
    term: string;
    definition: string;
    details?: string[];
    retention: number;
    childNotes?: NoteType[];
};

@customElement("flashcard-note")
export class FlashcardNoteElement extends AbstractNoteElement {
    @property({ type: String })
    term: string = "";

    @property({ type: String })
    definition: string = "";

    @property({ type: String })
    details?: string[];

    flipCard() {
        this.flipped = !this.flipped;
    }

    private termTemplate() {
        return html`
            <h1 style="display: ${this.flipped ? "none" : "block"}">
                ${this.term}
            </h1>
        `;
    }

    private definitionTemplate() {
        return html`
            <p style="display: ${this.flipped ? "block" : "none"}">
                ${this.definition}
            </p>
        `;
    }

    private detailsTemplate() {
        return this.details?.length === 0
            ? ""
            : html`
                  <ol style="display: ${this.flipped ? "block" : "none"}">
                      ${this.details?.map((detail) => html`<li>${detail}</li>`)}
                  </ol>
              `;
    }

    protected render() {
        return html`
            <div
                @click="${this.flipCard}"
                style="background-color: ${this.flipped ? "var(--container)" : "var(--background)"};"
            >
                ${this.termTemplate()} ${this.definitionTemplate()}
                ${this.detailsTemplate()}
            </div>
        `;
    }

    static generateElement(flashcardData: FlashcardType): FlashcardNoteElement {
        let newFlashcard = document.createElement("flashcard-note");

        newFlashcard.term = flashcardData.term;
        newFlashcard.definition = flashcardData.definition;
        newFlashcard.details = flashcardData.details;
        newFlashcard.retention = flashcardData.retention || 0;
        newFlashcard.childNotes = flashcardData.childNotes;

        if (newFlashcard.childNotes !== undefined) {
            NotesViewerElement.generateElementList(newFlashcard.childNotes);
        }

        return newFlashcard;
    }

    toJSON() {
        return {
            type: FLASHCARD_TYPE_NAME,
            term: this.term,
            definition: this.definition,
            details: this.details,
            retention: this.retention,
            childNotes: this.childNotes,
        } as FlashcardType;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "flashcard-note": FlashcardNoteElement;
    }
}
