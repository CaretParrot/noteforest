import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { AbstractNoteElement } from "./abstract-note";

export const FORMULA_TYPE_NAME = "formula";

@customElement("formula-note")
export class FormulaNoteElement extends AbstractNoteElement {
    @property({ type: String })
    formulaTitle: string = "";

    @property({ type: String })
    formula: string = "";

    @property({ type: String })
    criteria?: string[];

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
            flex-flow: column wrap;
            justify-content: center;
            align-items: center;
            width: 100%;
            background-color: var(--container);
            border-radius: var(--base-unit);
        }
    `;

    flipCard() {
        this.flipped = !this.flipped;
    }

    private titleTemplate() {
        return html`
            <h1 style="display: ${this.flipped ? "none" : "block"}">
                ${this.formulaTitle}
            </h1>
        `;
    }

    private formulaTemplate() {
        return html`
            <h1 style="display: ${this.flipped ? "block" : "none"}">
                ${this.formula}
            </h1>
        `;
    }

    private criteriaTemplate() {
        return this.criteria?.length === 0
            ? ""
            : html`
                  <ul style="display: ${this.flipped ? "block" : "none"}">
                      ${this.criteria?.map((criteria) => html`<li>${criteria}</li>`)}
                  </ul>
              `;
    }

    protected render() {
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

    toJSON() {
        return {
            type: FORMULA_TYPE_NAME,
            title: this.formulaTitle,
            formula: this.formula,
            criteria: this.criteria,
        };
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "formula-note": FormulaNoteElement;
    }
}
