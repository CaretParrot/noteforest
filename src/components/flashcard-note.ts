import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { AbstractNoteElement } from "./abstract-note";

export const FLASHCARD_TYPE_NAME = "flashcard";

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

    static generateElement(
        term: string,
        definition: string,
        details: string[] = [],
        retention: number = 0
    ): FlashcardNoteElement {
        let newFlashcard = document.createElement("flashcard-note");

        newFlashcard.term = term;
        newFlashcard.definition = definition;
        newFlashcard.details = details;
        newFlashcard.retention = retention;

        return newFlashcard;
    }

    toJSON() {
        return {
            type: FLASHCARD_TYPE_NAME,
            term: this.term,
            definition: this.definition,
            details: this.details,
            retention: this.retention
        };
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "flashcard-note": FlashcardNoteElement;
    }
}
