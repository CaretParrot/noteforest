import ProcessNoteElement from "../components/process-note.ts";
import { type Note } from "./note.ts";

export type Process = {
    type: string;
    title: string;
    steps: string[];
    children?: Note[];
};

export const PROCESS_TYPE_NAME = "process";

export function formatObject(object: any): Process {
    try {
        return {
            type: object.type,
            title: object.title,
            steps: object.steps,
            children: object.children,
        } as Process;
    } catch (error) {
        throw error;
    }
}

export function generateElement(note: Process): ProcessNoteElement {
    let newProcess = document.createElement("process-note");

    newProcess.processTitle = note.title;
    newProcess.steps = note.steps;
    newProcess.flipped = false;

    return newProcess;
}
