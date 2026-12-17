import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("flashcard-note")
export default class FlashcardNoteElement extends LitElement {
    @property({ type: String })
    term: string = "";

    @property({ type: String })
    definition: string = "";

    @property({ type: String })
    details?: string[] = [];

    @property({ type: Boolean })
    flipped: boolean = false;

    static styles = css`
        :host {
            width: 100%;
            height: 100%;
        }

        div {
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 100%;
            background-color: var(--container);
            border-radius: var(--base-unit);
        }

        p {
            text-align: center;
            justify-content: center;
            display: flex;
        }
    `;

    flipCard() {
        this.flipped = !this.flipped;
    }

    termTemplate() {
        return html`
            <h1 style="display: ${this.flipped ? "none" : "block"}">
                ${this.term}
            </h1>
        `;
    }

    definitionTemplate() {
        return html`
            <p style="display: ${this.flipped ? "block" : "none"}">
                ${this.definition}
            </p>
        `;
    }

    detailsTemplate() {
        return html`
            <ol style="display: ${this.flipped ? "block" : "none"}">
                ${this.details?.map((detail) => html`<li>${detail}</li>`)}
            </ol>
        `;
    }

    render() {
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
        details: string[] = []
    ): FlashcardNoteElement {
        let newFlashcard = document.createElement("flashcard-note");

        newFlashcard.term = term;
        newFlashcard.definition = definition;
        newFlashcard.details = details;

        return newFlashcard;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "flashcard-note": FlashcardNoteElement;
    }
}
