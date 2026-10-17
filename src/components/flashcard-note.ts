import {LitElement, css, html} from "lit";
import {customElement, property} from "lit/decorators.js";

@customElement("flashcard-note")
export default class FlashcardNote extends LitElement {
    @property({type: String})
    term: string = "";
    
    @property({type: String})
    definition: string = "";

    @property({ type: Boolean })
    flipped: boolean = false;

    styles = css`
        :host {
            cursor: pointer;
        }
    `;

    flipCard() {
        this.flipped = !this.flipped;
    }

    termTemplate() {
        return html`
            <h1
                style="display: ${this.flipped ? "none" : "block"}">
                ${this.term}
            </h1>
        `;
    }

    definitionTemplate() {
        return html`
            <div
                style="display: ${this.flipped ? "block" : "none"}">
                ${this.definition}
            </div>
        `;
    }

    render() {
        return html`
            <div @click="${this.flipCard}">
                ${this.termTemplate()}
                ${this.definitionTemplate()}
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "flashcard-note": FlashcardNote;
    }
}