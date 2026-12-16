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

    styles = css`
        div {
            cursor: pointer;
            display: flex;
            justify-content: center;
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
            <div @click="${this.flipCard}">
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
