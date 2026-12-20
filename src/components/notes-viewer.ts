import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import * as NoteModule from "../note.ts";

const RETENTION_INCREMENT = 1;
const RETENTION_DECREMENT = -2;

@customElement("notes-viewer")
export default class NotesViewerElement extends LitElement {
    @property({ type: Number })
    noteCount: number = 0;

    @property({ type: Number })
    currentNote: number = 0;

    @property({ type: FileList })
    jsonFiles: FileList | null = null;

    @property({ type: String })
    notesList: NoteModule.NoteElement[] = [];

    static styles = css`
        :host {
            display: grid;
            grid: 1fr 5fr 1fr / 1fr;
            width: 100%;
            gap: var(--base-unit);
        }

        div {
            display: flex;
            flex: row wrap;
            width: 100%;
            justify-content: center;
            align-items: center;
            background-color: var(--container);
            border-radius: var(--base-unit);
            gap: var(--base-unit);
        }

        input {
            border-radius: var(--base-unit);
        }

        button {
            background-color: var(--background);
            color: var(--text);
            border: none;
            border-radius: var(--base-unit);
            font-family: "Inter", sans-serif;
            font-optical-sizing: auto;
            font-weight: 400;
            font-style: normal;
            cursor: pointer;
        }
    `;

    private topToolbarTemplate() {
        return html`<div>
            <input
                type="file"
                @change="${(event: { target: HTMLInputElement }) =>
                    this.loadNotes(event)}"
                @click="${(event: { target: HTMLInputElement }) => (event.target.value = "")}"
            />
        </div>`;
    }

    private decreaseRetention() {
        this.notesList[this.currentNote].retention -= RETENTION_DECREMENT;
        this.incrementNoteIndex();
    }

    private increaseRetention() {
        this.notesList[this.currentNote].retention += RETENTION_INCREMENT;
        this.incrementNoteIndex();
    }

    private decrementNoteIndex() {
        this.currentNote =
            (this.currentNote + this.noteCount - 1) % this.noteCount;
        this.updateViewer();
    }

    private incrementNoteIndex() {
        this.currentNote = (this.currentNote + 1) % this.noteCount;
        this.updateViewer();
    }

    private bottomToolbarTemplate() {
        return html`
            <div style="display: ${this.jsonFiles === null ? "none" : "flex"}">
                <button @click="${this.saveProgress}">Save</button>
                <button @click=${this.decreaseRetention}>&#x2717</button>
                <button @click=${this.decrementNoteIndex}>&lt;--</button>
                <label>${this.currentNote + 1}/${this.noteCount}</label>
                <button @click=${this.incrementNoteIndex}>--&gt;</button>
                <button @click=${this.increaseRetention}>&#x2713;</button>
                <label>${this.notesList.length === 0 ? "" : this.notesList[this.currentNote].retention}</label>
            </div>
        `;
    }

    private saveProgress() {
        const link = document.createElement("a");
        const data = new Blob([JSON.stringify(this.toJSON())], {
            type: "text/json"
        });

        link.href = URL.createObjectURL(data);
        link.download = this.jsonFiles === null ? "" : this.jsonFiles[0].name;
        link.click();
    }

    protected render() {
        return html`
            ${this.topToolbarTemplate()}
            <slot></slot>
            ${this.bottomToolbarTemplate()}
        `;
    }

    private setupNotes(notesList: NoteModule.NoteElement[]): void {
        this.noteCount = notesList.length;
        this.currentNote = 0;

        this.updateViewer();
    }

    private addNotes(notes: object[]): NoteModule.NoteElement[] {
        let notesList = [];
        this.innerHTML = "";

        for (let i = 0; i < notes.length; i++) {
            let newElement = NoteModule.generateElement(notes[i]);
            this.appendChild(newElement);
            notesList.push(newElement);
        }

        return notesList;
    }

    private updateViewer(): void {
        for (let i = 0; i < this.notesList.length; i++) {
            this.notesList[i].style.display = "none";
        }

        this.notesList[this.currentNote].flipped = false;
        this.notesList[this.currentNote].style.display = "flex";
    }

    private readFile(file: File, callback: Function): void {
        const reader = new FileReader();
        reader.onload = () => callback(null, reader.result);
        reader.onerror = (error) => callback(error, null);
        reader.readAsText(file);
    }

    private loadNotes(event: { target: HTMLInputElement }): void {
        this.jsonFiles = event.target.files;
        if (this.jsonFiles !== null) {
            this.readFile(
                this.jsonFiles[0],
                (error: string, result: string) => {
                    if (error !== null) {
                        throw error;
                    }

                    this.notesList = this.addNotes(JSON.parse(result));
                    this.setupNotes(this.notesList);
                }
            );
        }
    }

    toJSON(): object[] {
        let noteOutput = [];

        for (let i = 0; i < this.noteCount; i++) {
            noteOutput.push(this.notesList[i].toJSON());
        }

        return noteOutput;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "notes-viewer": NotesViewerElement;
    }
}
