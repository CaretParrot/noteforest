import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { AbstractNoteElement } from "./abstract-note";

export const PROCESS_TYPE_NAME = "process";

@customElement("process-note")
export class ProcessNoteElement extends AbstractNoteElement {
    @property({ type: String })
    processTitle: string = "";

    @property({ type: String })
    steps: string[] = [];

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
            flex-flow: column wrap;
            justify-content: center;
            align-items: center;
            width: 100%;
            background-color: var(--container);
            border-radius: var(--base-unit);
        }
    `;

    flipCard() {
        this.flipped = !this.flipped;
    }

    private titleTemplate() {
        return html`
            <h1 style="display: ${this.flipped ? "none" : "block"}">
                ${this.processTitle}
            </h1>
        `;
    }

    private processTemplate() {
        return html`
            <ol style="display: ${this.flipped ? "block" : "none"}">
                ${this.steps.map((step) => html`<li>${step}</li>`)}
            </ol>
        `;
    }

    protected render() {
        return html`
            <div
                @click="${this.flipCard}"
                style="background-color: ${this.flipped ? "var(--container)" : "var(--background)"};"
            >
                ${this.titleTemplate()} ${this.processTemplate()}
            </div>
        `;
    }

    static generateElement(
        title: string,
        steps: string[] = []
    ): ProcessNoteElement {
        let newProcess = document.createElement("process-note");

        newProcess.processTitle = title;
        newProcess.steps = steps;

        return newProcess;
    }

    toJSON() {
        return {
            type: PROCESS_TYPE_NAME,
            title: this.processTitle,
            steps: this.steps,
        };
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "process-note": ProcessNoteElement;
    }
}
