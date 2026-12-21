import { customElement, property } from "lit/decorators.js";
import NotesViewerElement, { type NoteType } from "../pages/notes-viewer";
import { AbstractNoteElement } from "./abstract-note";
import { html, css } from "lit";

export const LIST_TYPE_NAME = "list";

export type ListType = {
    type: string;
    listTitle: string;
    list: string[];
    retention: number;
    childNotes: NoteType[];
};

@customElement("list-note")
export class ListNoteElement extends AbstractNoteElement {
    @property({ type: String })
    listTitle: string = "";

    @property({ type: String })
    list: string[] = [];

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

    private titleTemplate() {
        return html`
            <h1 style="display: ${this.flipped ? "none" : "block"}">
                ${this.listTitle}
            </h1>
        `;
    }

    private listTemplate() {
        return this.list?.length === 0
            ? ""
            : html`
                  <ol style="display: ${this.flipped ? "block" : "none"}">
                      ${this.list?.map((item) => html`<li>${item}</li>`)}
                  </ol>
              `;
    }

    protected render() {
        return html`
            <div
                @click="${this.flipCard}"
                style="background-color: ${this.flipped ? "var(--container)" : "var(--background)"};"
            >
                ${this.titleTemplate()} ${this.listTemplate()}
            </div>
        `;
    }

    static generateElement(listData: ListType): ListNoteElement {
        let newList = document.createElement("list-note");

        newList.listTitle = listData.listTitle;
        newList.list = listData.list;
        newList.retention = listData.retention || 0;
        newList.childNotes = listData.childNotes;

        if (newList.childNotes !== undefined) {
            NotesViewerElement.generateElementList(newList.childNotes);
        }

        return newList;
    }

    toJSON(): ListType {
        return {
            type: LIST_TYPE_NAME,
            listTitle: this.listTitle,
            list: this.list,
            retention: this.retention,
            childNotes: this.childNotes,
        } as ListType;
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
        "list-note": ListNoteElement;
    }
}
