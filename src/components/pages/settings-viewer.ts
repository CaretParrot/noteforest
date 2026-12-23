import { LitElement, css, html, type HTMLTemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";

/**
 * Panel for customizing the retention changes and the theme of the UI.
 */
@customElement("settings-viewer")
export default class SettingsViewerElement extends LitElement {
    @property({ type: String })
    settings: Map<string, string | number | boolean> = new Map<
        string,
        string | number | boolean
    >([
        ["Hue", localStorage.getItem("hue") || 270],
        [
            "Retention Increment",
            localStorage.getItem("retentionIncrement") || 1,
        ],
        [
            "Retention Decrement",
            localStorage.getItem("retentionDecrement") || -2,
        ],
    ]);

    static styles = css`
        :host {
            display: none;
            grid: auto / 1fr 1fr;
            align-items: center;
            background-color: var(--container);
            gap: var(--base-unit);
            padding: var(--base-unit);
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

        input {
            background-color: var(--background);
        }
    `;

    /**
     * Lays out all setting options and inputs to change them.
     */
    private settingsTemplate() {
        let results: HTMLTemplateResult[] = [];

        this.settings.forEach((value, key) => {
            results.push(
                html`<label>${key}</label
                    ><input
                        type="${typeof value === "number" ? "text" : "number"}"
                        value="${value}"
                    />`
            );
        });

        return results;
    }

    protected render() {
        return html`${this.settingsTemplate()}`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "settings-viewer": SettingsViewerElement;
    }
}
