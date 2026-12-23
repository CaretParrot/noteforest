import { html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { AbstractNoteElement } from "./abstract-note";
import NotesViewerElement, { type NoteType } from "../pages/notes-viewer";

export const FORMULA_TYPE_NAME = "formula";

export type FormulaType = {
    type: string;
    formulaTitle: string;
    formula: string;
    criteria?: string[];
    retention: number;
    childNotes: NoteType[];
};

/**
 * Defines a formula with a title, formula, and optional criteria. 
 * Works best when using LaTeX parsing or the HTML math tag.
 */
@customElement("formula-note")
export class FormulaNoteElement extends AbstractNoteElement {
    @property({ type: String })
    formulaTitle: string = "";

    @property({ type: String })
    formula: string = "";

    @property({ type: String })
    criteria: string[] = [];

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

    static generateElement(formulaData: FormulaType): FormulaNoteElement {
        let newFormula = document.createElement("formula-note");

        newFormula.formulaTitle = formulaData.formulaTitle;
        newFormula.formula = formulaData.formula;
        newFormula.criteria = formulaData.criteria || [];
        newFormula.retention = formulaData.retention || 0;
        newFormula.childNotes = formulaData.childNotes;

        return newFormula;
    }

    toJSON() {
        return {
            type: FORMULA_TYPE_NAME,
            formulaTitle: this.formulaTitle,
            formula: this.formula,
            criteria: this.criteria,
            retention: this.retention,
            childNotes: this.childNotes,
        } as FormulaType;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "formula-note": FormulaNoteElement;
    }
}
