import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("process-note")
export default class ProcessNoteElement extends LitElement {
    @property({ type: String })
    processTitle: string = "";

    @property({ type: String })
    steps: string[] = [];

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

    titleTemplate() {
        return html`
            <h1 style="display: ${this.flipped ? "none" : "block"}">
                ${this.processTitle}
            </h1>
        `;
    }

    processTemplate() {
        return html`
            <ol style="display: ${this.flipped ? "block" : "none"}">
                ${this.steps.map((step) => html`<li>${step}</li>`)}
            </ol>
        `;
    }

    render() {
        return html`
            <div @click="${this.flipCard}">
                ${this.titleTemplate()} ${this.processTemplate()}
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "process-note": ProcessNoteElement;
    }
}
