import { LitElement, css, type HTMLTemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { type NoteType } from "../pages/notes-viewer";

export type AbstractNoteType = {
    type: string;
    retention?: number;
    childNotes?: NoteType[];
};

/**
 * Defines the required properties for a notecard. This includes the flipped state, retention
 * score, any child notes, and whether the note is a root note (required for import and export).
 */
@customElement("abstract-note")
export class AbstractNoteElement extends LitElement {
    @property({ type: Boolean })
    flipped: boolean = false;

    @property({ type: Number })
    retention: number = 0;

    @property({ type: String })
    childNotes: NoteType[] = [];

    @property({ type: Boolean })
    rootNote: boolean = false;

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

    flipCard(): void {
        this.flipped = !this.flipped;
    }

    protected render(): HTMLTemplateResult | HTMLTemplateResult[] {
        throw `Method render() must be implemented.`;
    }

    static generateElement(_data: object): any {
        throw "Method generateElement() must be implemented.";
    }

    toJSON(): object {
        throw "Method toJSON() must be implemented.";
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "abstract-note": AbstractNoteElement;
    }
}
