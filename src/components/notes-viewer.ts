import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { type NoteElement } from "../note.ts";

@customElement("notes-viewer")
export default class NotesViewer extends LitElement {
    @property({ type: Number })
    noteCount: number = 0;

    @property({ type: Number })
    currentNote: number = 0;

    styles = css`
        :host {
            display: grid;
            grid: auto / 1fr;
        }

        div {
            display: flex;
            flex: row wrap;
        }
    `;

    decrementNoteIndex() {
        this.currentNote = ((this.currentNote - 1) % this.noteCount);
    }

    incrementNoteIndex() {
        this.currentNote = ((this.currentNote + 1) % this.noteCount);
    }

    bottomToolbarTemplate() {
        return html`
            <div>
                <button @click=${this.decrementNoteIndex}>&lt;--</button>
                <label>${this.currentNote + 1}/${this.noteCount}</label>
                <button @click=${this.incrementNoteIndex}>--&gt;</button>
            </div>
        `;
    }

    render() {
        return html`
            <slot>
            
            </slot>
            ${this.bottomToolbarTemplate()}
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "notes-viewer": NotesViewer;
    }
}
