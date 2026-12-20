export class UnionFind<T> {
    #items: T[];
    #id: number[];
    #size: number[];

    constructor(items: T[] = []) {
        this.#items = items;
        this.#id = [];
        this.#size = [];

        for (let i = 0; i < this.size; i++) {
            this.#id.push(i);
            this.#size.push(1);
        }
    }

    getIndex(item: T): number {
        for (let i = 0; i < this.size; i++) {
            if (this.#items[i] === item) {
                return i;
            }
        }

        throw `Item ${item} not found.`;
    }

    find(index: number): number {
        if (index < 0 || index >= this.size) {
            throw "ERROR: Index out of bounds.";
        }

        let idIndex = index;

        while (true) {
            if (idIndex === this.#id[idIndex]) {
                return idIndex;
            } else {
                idIndex = this.#id[idIndex];
            }
        }
    }

    sizeOfComponent(index: number) {
        return this.#size[this.find(index)];
    }

    get disjointSets(): Set<T[]> {
        let mapping = new Map<number, T[]>();

        for (let i = 0; i < this.size; i++) {
            let id = this.find(i);

            if (mapping.get(id) === undefined) {
                mapping.set(id, []);
            }

            mapping.get(id)?.push(this.#items[i]);
        }

        let result = new Set<T[]>();

        mapping.forEach((values, key) => {
            result.add(values);
        });

        return result;
    }

    union(index1: number, index2: number): boolean {
        let id1 = this.find(index1);
        let id2 = this.find(index2);

        if (id1 === id2) {
            return false;
        }

        if (this.#size[id1] < this.#size[id2]) {
            this.#id[id1] = id2;
            this.#size[id2] += this.#size[id1];
        } else {
            this.#id[id2] = id1;
            this.#size[id1] += this.#size[id2];
        }

        return true;
    }

    addItem(item: T) {
        this.#items.push(item);
        this.#id.push(this.size);
        this.#size.push(1);
    }

    connected(index1: number, index2: number) {
        return this.find(index1) === this.find(index2);
    }

    get data() {
        return { items: this.#items, ids: this.#id, size: this.#size };
    }

    get size() {
        return this.#items.length;
    }
}
