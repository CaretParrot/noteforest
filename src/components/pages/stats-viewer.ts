import { LitElement, css, html, type HTMLTemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { NoteType } from "./notes-viewer";

@customElement("stats-viewer")
export default class StatsViewerElement extends LitElement {
    @property({ type: String })
    stats: Map<string, string | number | null> = new Map();

    @property({ type: FileList })
    jsonFiles: FileList | null = null;

    @property({ type: String })
    notesList: NoteType[] = [];

    @property({ type: Number })
    noteCount: number = this.notesList.length;

    static styles = css`
        :host {
            display: none;
            grid: auto 1fr / 1fr;
            align-items: stretch;
            gap: var(--base-unit);
        }

        label,
        input {
            text-align: center;
            align-content: center;
            padding: var(--base-unit);
            border: none;
            border-radius: var(--base-unit);
            font-family: "Inter", sans-serif;
            font-optical-sizing: auto;
            font-weight: 400;
            font-style: normal;
        }

        div {
            background-color: var(--container);
            padding: var(--base-unit);
            border-radius: var(--base-unit);
            display: flex;
            flex-flow: row wrap;
            justify-content: center;
        }

        input {
            background-color: var(--background);
        }

        #stats-wrapper {
            display: grid;
            grid: auto / 1fr;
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

    private statsTemplate() {
        let results: HTMLTemplateResult[] = [];

        this.stats.forEach((value, key) => {
            results.push(html`<label>${key}: ${value ?? "???"}</label>`);
        });

        return results;
    }

    protected render() {
        return html`${this.topToolbarTemplate()}
            <div id="stats-wrapper">${this.statsTemplate()}</div>`;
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

                    this.innerHTML = "";
                    this.notesList = JSON.parse(result);
                    this.noteCount = this.notesList.length;
                    this.stats.set("Mean Retention", this.meanRetention());
                    this.stats.set("Median Retention", this.medianRetention());
                }
            );
        }
    }

    private meanRetention(): number {
        let sum = 0;

        for (let i = 0; i < this.noteCount; i++) {
            sum += this.notesList[i].retention || 0;
        }

        return sum / this.noteCount;
    }

    private medianRetention(): number {
        const sortedList = this.notesList.sort(
            (a, b) => (a.retention || 0) - (b.retention || 0)
        );
        const n = sortedList.length;

        return n % 2 === 0
            ? (sortedList[n / 2].retention + sortedList[n / 2 - 1].retention) /
                  2
            : sortedList[Math.floor(n / 2)].retention;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "stats-viewer": StatsViewerElement;
    }
}
