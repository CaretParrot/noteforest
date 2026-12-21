import { html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { AbstractNoteElement } from "./abstract-note.ts";
import NotesViewerElement, { type NoteType } from "../pages/notes-viewer.ts";

export const PROCESS_TYPE_NAME = "process";

export type ProcessType = {
    type: string;
    processTitle: string;
    steps: string[];
    retention: number;
    childNotes: NoteType[];
};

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

    static generateElement(processData: ProcessType): ProcessNoteElement {
        let newProcess = document.createElement("process-note");

        newProcess.processTitle = processData.processTitle;
        newProcess.steps = processData.steps;
        newProcess.retention = processData.retention || 0;
        newProcess.childNotes = processData.childNotes;

        if (newProcess.childNotes !== undefined) {
            NotesViewerElement.generateElementList(newProcess.childNotes);
        }

        return newProcess;
    }

    toJSON() {
        return {
            type: PROCESS_TYPE_NAME,
            processTitle: this.processTitle,
            steps: this.steps,
            retention: this.retention,
            childNotes: this.childNotes,
        } as ProcessType;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "process-note": ProcessNoteElement;
    }
}
