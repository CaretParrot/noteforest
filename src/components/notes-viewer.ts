import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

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

    changeNoteIndex(amount: number) {
        this.currentNote = ((this.currentNote + amount) % this.noteCount);
    }

    bottomToolbarTemplate() {
        return html`
            <div>
                <button @click=${this.changeNoteIndex(-1)}>&lt;--</button>
                <label>${this.currentNote}/${this.noteCount}</label>
                <button @click=${this.changeNoteIndex(1)}>--&gt;</button>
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
