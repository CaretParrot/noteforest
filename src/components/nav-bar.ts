import { LitElement, css, html, type HTMLTemplateResult } from "lit";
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
            padding: var(--base-unit);
            border-radius: var(--base-unit);
            cursor: pointer;

            font-family: "Inter", sans-serif;
            font-optical-sizing: auto;
            font-weight: 400;
            font-style: normal;
        }
    `;

    private pageButtonsTemplate() {
        let results: HTMLTemplateResult[] = [];

        this.pages.forEach((_value, key) =>
            results.push(
                html`<button
                    @click="${(_event: { target: HTMLButtonElement }) =>
                        this.openPage(key)}"
                >
                    ${key}
                </button>`
            )
        );

        return results;
    }

    openPage(page: string) {
        this.pages.forEach((value, key) => {
            key === page
                ? (value.style.display = "grid")
                : (value.style.display = "none");
        });
    }

    protected render() {
        this.openPage(this.pages.entries().next().value?.[0] || "");

        return html`<div>${this.pageButtonsTemplate()}</div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "nav-bar": NavBarElement;
    }
}
