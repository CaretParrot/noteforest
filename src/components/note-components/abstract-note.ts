import { LitElement, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import NotesViewerElement, { type NoteType } from "../pages/notes-viewer";

@customElement("abstract-note")
export class AbstractNoteElement extends LitElement {
    @property({ type: Boolean })
    flipped: boolean = false;

    @property({ type: Number })
    retention: number = 0;

    @property({ type: String })
    childNotes?: NoteType[];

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

    protected render() {
        throw `Method render() must be implemented.`;
    }

    static generateElement(..._properties: any[]): any {
        throw "Method generateElement() must be implemented.";
    }

    toJSON() {
        throw "Method toJSON() must be implemented.";
    }

    static generateChildElements(childData?: NoteType[]) {
        if (childData === undefined) {
            return;
        }

        for (let i = 0; i < childData.length; i++) {
            NotesViewerElement.generateElement(childData[i]);
        }
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "abstract-note": AbstractNoteElement;
    }
}
