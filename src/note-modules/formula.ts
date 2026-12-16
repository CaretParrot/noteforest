import type FormulaNoteElement from "../components/formula-note.ts";
import { type Note } from "./note.ts";

export type Formula = {
    type: string;
    title: string;
    formula: string;
    criteria?: string[];
    children?: Note[];
};

export const FORMULA_TYPE_NAME = "formula";

export function formatObject(object: any): Formula {
    try {
        return {
            type: object.type,
            title: object.title,
            criteria: object.criteria,
            formula: object.formula,
            children: object.children,
        } as Formula;
    } catch (error) {
        throw error;
    }
}

export function generateElement(note: Formula): FormulaNoteElement {
    let newFormula = document.createElement("formula-note");

    newFormula.formulaTitle = note.title;
    newFormula.formula = note.formula;
    newFormula.criteria = note.criteria;
    newFormula.flipped = false;

    return newFormula;
}
