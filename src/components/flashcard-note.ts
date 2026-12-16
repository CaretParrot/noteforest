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

    styles = css`
        div {
            cursor: pointer;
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
            <div style="display: ${this.flipped ? "block" : "none"}">
                ${this.definition}
            </div>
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
            <div @click="${this.flipCard}">
                ${this.termTemplate()} ${this.definitionTemplate()}
                ${this.detailsTemplate()}
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "flashcard-note": FlashcardNoteElement;
    }
}
