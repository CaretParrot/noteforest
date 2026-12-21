import { LitElement, css, html, type HTMLTemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("settings-viewer")
export default class SettingsViewerElement extends LitElement {
    @property({ type: String })
    settings: Map<string, string | number> = new Map();

    static styles = css`
        :host {
            display: grid;
            grid: auto / 1fr 1fr;
            align-items: center;
            background-color: var(--container);
        }

        label,
        input {
            text-align: center;
            align-content: center;
            background-color: var(--background);
            padding: var(--base-unit);
            border: none;
            border-radius: var(--base-unit);
            font-family: "Inter", sans-serif;
            font-optical-sizing: auto;
            font-weight: 400;
            font-style: normal;
        }
    `;

    private settingsTemplate() {
        let results: HTMLTemplateResult[] = [];

        this.settings.forEach((value, key) => {
            results.push(
                html`<label>${key}</label
                    ><input
                        type="${typeof value === "string" ? "text" : "number"}"
                        value="${value}"
                    />`
            );
        });

        return results;
    }

    protected render() {
        return html` ${this.settingsTemplate()} `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "settings-viewer": SettingsViewerElement;
    }
}
