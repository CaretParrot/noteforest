import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("notes-viewer")
export default class NotesViewer extends LitElement {
    render() {
        return html`<slot></slot>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "notes-viewer": NotesViewer;
    }
}
