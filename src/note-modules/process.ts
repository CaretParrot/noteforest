import { type Note } from "./note.ts";

export type Process = {
    title: string;
    steps: string[];
    children?: Note[];
};

export function formatObject(object: any): Process {
    try {
        return {
            title: object.title,
            steps: object.steps,
            children: object.children,
        } as Process;
    } catch (error) {
        throw error;
    }
}
