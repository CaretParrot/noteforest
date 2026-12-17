import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("formula-note")
export default class FormulaNoteElement extends LitElement {
    @property({ type: String })
    formulaTitle: string = "";

    @property({ type: String })
    formula: string = "";

    @property({ type: String })
    criteria?: string[] = [];

    @property({ type: Boolean })
    flipped: boolean = false;

    static styles = css`
        :host {
            width: 100%;
            height: 100%;
        }

        div {
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 100%;
            background-color: var(--container);
            border-radius: var(--base-unit);
        }
    `;

    flipCard() {
        this.flipped = !this.flipped;
    }

    titleTemplate() {
        return html`
            <h1 style="display: ${this.flipped ? "none" : "block"}">
                ${this.formulaTitle}
            </h1>
        `;
    }

    formulaTemplate() {
        return html`
            <h1 style="display: ${this.flipped ? "block" : "none"}">
                ${this.formula}
            </h1>
        `;
    }

    criteriaTemplate() {
        return html`
            <ul style="display: ${this.flipped ? "block" : "none"}">
                ${this.criteria?.map((criteria) => html`<li>${criteria}</li>`)}
            </ul>
        `;
    }

    render() {
        return html`
            <div
                @click="${this.flipCard}"
                style="background-color: ${this.flipped ? "var(--container)" : "var(--background)"};"
            >
                ${this.titleTemplate()} ${this.formulaTemplate()}
                ${this.criteriaTemplate()}
            </div>
        `;
    }

    static generateElement(
        title: string,
        formula: string,
        criteria: string[] = []
    ): FormulaNoteElement {
        let newFormula = document.createElement("formula-note");

        newFormula.formulaTitle = title;
        newFormula.formula = formula;
        newFormula.criteria = criteria;

        return newFormula;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "formula-note": FormulaNoteElement;
    }
}
