import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import {
    FLASHCARD_TYPE_NAME,
    FlashcardNoteElement,
    type FlashcardType,
} from "../note-components/flashcard-note.ts";
import {
    PROCESS_TYPE_NAME,
    ProcessNoteElement,
    type ProcessType,
} from "../note-components/process-note.ts";
import {
    FORMULA_TYPE_NAME,
    FormulaNoteElement,
    type FormulaType,
} from "../note-components/formula-note.ts";
import {
    LIST_TYPE_NAME,
    ListNoteElement,
    type ListType,
} from "../note-components/list-note.ts";
import SettingsViewerElement from "./settings-viewer.ts";

export type NoteElement =
    | FlashcardNoteElement
    | ProcessNoteElement
    | FormulaNoteElement
    | ListNoteElement;

export type NoteType = FlashcardType | ProcessType | FormulaType | ListType;

const UNKNOWN_NOTE_TYPE = "ERROR: Unknown note type detected.";

/**
 * A wrapper element that loads a JSON file and converts the data into flashcards.
 * Offers standard traversal and a mode to check retention over time.
 * Allows multiple viewers to have self-contained data.
 * Main target for settings.
 */
@customElement("notes-viewer")
export default class NotesViewerElement extends LitElement {
    /**
     * Note: This uses a zero-based index. The client will see a one-based index for more intuitive
     * enumeration.
     */
    @property({ type: Number })
    currentNote: number = 0;

    @property({ type: FileList })
    jsonFiles: FileList | null = null;

    @property({ type: String })
    notesList: NoteElement[] = [];

    @property({ type: Number })
    noteCount: number = this.notesList.length;

    @property({ type: SettingsViewerElement })
    settingsLink: SettingsViewerElement | null = null;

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
            text-align: center;
            align-content: center;
            padding: var(--base-unit);
            border: none;
            background-color: var(--background);
            border-radius: var(--base-unit);
            font-family: "Inter", sans-serif;
            font-optical-sizing: auto;
            font-weight: 400;
            font-style: normal;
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

    /**
     * Decreases the retention by the specified amount, then moves to the next note.
     */
    private decreaseRetention() {
        this.notesList[this.currentNote].retention += +(
            this.settingsLink?.settings.get("retentionDecrement") || -2
        );
        this.incrementNoteIndex();
    }

    /**
     * Increases the retention by the specified amount, then moves to the next note.
     */
    private increaseRetention() {
        this.notesList[this.currentNote].retention += +(
            this.settingsLink?.settings.get("retentionIncrement") || 1
        );
        this.incrementNoteIndex();
    }

    /**
     * Moves to the previous note in the series.
     */
    private decrementNoteIndex() {
        this.currentNote =
            (this.currentNote + this.noteCount - 1) % this.noteCount;
        this.updateViewer();
    }

    /**
     * Moves to the next note in the series.
     */
    private incrementNoteIndex() {
        this.currentNote = (this.currentNote + 1) % this.noteCount;
        this.updateViewer();
    }

    private topToolbarTemplate() {
        return html`
            <div>
                <input
                    type="file"
                    @change="${(event: { target: HTMLInputElement }) =>
                        this.loadNotes(event)}"
                    @click="${(event: { target: HTMLInputElement }) => (event.target.value = "")}"
                />
            </div>
        `;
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
                <label></label>
            </div>
        `;
    }

    protected render() {
        return html`
            ${this.topToolbarTemplate()}
            <slot></slot>
            ${this.bottomToolbarTemplate()}
        `;
    }

    /**
     * Creates a JSON file containing all the saved data in the notes viewer.
     */
    private saveProgress(): void {
        const link = document.createElement("a");
        const data = new Blob([JSON.stringify(this.toJSON())], {
            type: "text/json",
        });

        link.href = URL.createObjectURL(data);
        link.download = this.jsonFiles === null ? "" : this.jsonFiles[0].name;
        link.click();
    }

    /**
     * Appends the notes to the slot in the element.
     * Marks if the notes are root notes when saving progress later.
     */
    private addNotes(notes: NoteType[], rootNote: boolean): void {
        for (let i = 0; i < notes.length; i++) {
            let newElement = NotesViewerElement.generateElement(notes[i]);
            newElement.rootNote = rootNote;
            this.appendChild(newElement);
            this.notesList.push(newElement);

            if (notes[i].childNotes !== undefined) {
                this.addNotes(notes[i].childNotes || [], false);
            }
        }
    }

    /**
     * Updates the viewer to show the specified card.
     */
    private updateViewer(): void {
        for (let i = 0; i < this.notesList.length; i++) {
            this.notesList[i].flipped = false;

            i === this.currentNote
                ? (this.notesList[i].style.display = "flex")
                : (this.notesList[i].style.display = "none");
        }
    }

    /**
     * Helper function for reading a file and returning the result.
     */
    private readFile(file: File, callback: Function): void {
        const reader = new FileReader();
        reader.onload = () => callback(null, reader.result);
        reader.onerror = (error) => callback(error, null);
        reader.readAsText(file);
    }

    /**
     * Loads the notes from the file viewer element.
     * Clears the slot of any existing flashcards, then adds the new ones, setting the metadata.
     */
    private loadNotes(event: { target: HTMLInputElement }): void {
        this.jsonFiles = event.target.files;
        if (this.jsonFiles !== null) {
            this.readFile(
                this.jsonFiles[0],
                (error: string, result: string) => {
                    if (error !== null) {
                        throw error;
                    }

                    this.notesList = [];
                    this.addNotes(JSON.parse(result).notes, true);
                    this.noteCount = this.notesList.length;
                    this.currentNote = 0;

                    this.updateViewer();

                    if (this.settingsLink !== null) {
                        this.settingsLink.settings = new Map(
                            Object.entries(JSON.parse(result).metadata)
                        );
                    }
                }
            );
        }
    }

    /**
     * Exports all root note data to JSON, then returns it.
     * Child notes are skipped, since the root notes already store their data.
     */
    toJSON() {
        let noteOutput = [];

        for (let i = 0; i < this.noteCount; i++) {
            if (this.notesList[i].rootNote) {
                noteOutput.push(this.notesList[i].toJSON());
            }
        }

        return {
            metadata: Object.fromEntries(
                this.settingsLink?.settings || new Map()
            ),
            notes: noteOutput,
        };
    }

    /**
     * Chooses the correct note to generate based on the type field.
     */
    static generateElement(object: NoteType): NoteElement {
        switch (object.type) {
            case FLASHCARD_TYPE_NAME:
                return FlashcardNoteElement.generateElement(
                    object as FlashcardType
                );
            case PROCESS_TYPE_NAME:
                return ProcessNoteElement.generateElement(
                    object as ProcessType
                );
            case FORMULA_TYPE_NAME:
                return FormulaNoteElement.generateElement(
                    object as FormulaType
                );
            case LIST_TYPE_NAME:
                return ListNoteElement.generateElement(object as ListType);
            default:
                throw UNKNOWN_NOTE_TYPE;
        }
    }

    /**
     * Generates a list of note elements.
     */
    static generateElementList(object: NoteType[]): NoteElement[] {
        let elements = [];

        for (let i = 0; i < object.length; i++) {
            elements.push(NotesViewerElement.generateElement(object[i]));
        }

        return elements;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "notes-viewer": NotesViewerElement;
    }
}
