import { type Note } from "./note.ts";

export type Formula = {
    title: string;
    criteria?: string[];
    formula: string;
    children?: Note[];
};

export function formatObject(object: any): Formula {
    try {
        return {
            title: object.title,
            criteria: object.criteria,
            formula: object.formula,
            children: object.children,
        } as Formula;
    } catch (error) {
        throw error;
    }
}
