import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("nav-bar")
export default class NavBarElement extends LitElement {
    @property({ type: String })
    pages: Map<string, LitElement> = new Map<string, LitElement>();

    static styles = css`
        :host {
            background-color: var(--container);
            display: flex;
            flex-flow: row wrap;
            justify-content: center;
            align-items: center;
            padding: var(--base-unit);
        }

        * {
            background-color: var(--background);
            border-radius: var(--base-unit);
            gap: var(--base-unit);
            border: none;
            border-radius: var(--base-unit);
            font-family: "Inter", sans-serif;
            font-optical-sizing: auto;
            font-weight: 400;
            font-style: normal;
            cursor: pointer;
        }
    `;

    private flashcardsTemplate() {
        return html`<button
            @click="${(_event: { target: HTMLButtonElement }) =>
                this.openPage("flashcards")}"
        >
            Flashcards
        </button>`;
    }

    private settingsTemplate() {
        return html`<button
            @click="${(_event: { target: HTMLButtonElement }) =>
                this.openPage("settings")}"
        >
            Settings
        </button>`;
    }

    openPage(page: string) {
        this.pages.forEach((value, key) => {
            key === page
                ? (value.style.display = "grid")
                : (value.style.display = "none");
        });
    }

    protected render() {
        this.openPage("flashcards");

        return html`
            <div>${this.flashcardsTemplate()} ${this.settingsTemplate()}</div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "nav-bar": NavBarElement;
    }
}
