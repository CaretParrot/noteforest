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
        steps: string[] = [],
        retention: number = 0
    ): ProcessNoteElement {
        let newProcess = document.createElement("process-note");

        newProcess.processTitle = title;
        newProcess.steps = steps;
        newProcess.retention = retention;

        return newProcess;
    }

    toJSON() {
        return {
            type: PROCESS_TYPE_NAME,
            title: this.processTitle,
            steps: this.steps,
            retention: this.retention
        };
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "process-note": ProcessNoteElement;
    }
}
