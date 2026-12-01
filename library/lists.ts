export class Lists {
    private readonly countsOfThings = new Map<string, number>();
    constructor(data: string[]) {
        for (const entry of data) {
            this.countsOfThings.set(entry, (this.countsOfThings.get(entry) ?? 0) + 1);
        }
    }

    public get multipleOfTopThreeThings(): number {
        return [...this.countsOfThings]
            .toSorted((a, b) => a[1] < b[1] ? 1 : -1)
            .slice(0, 3)
            .reduce((p, [id]) => p * Number.parseInt(id), 1);
    }

    public get multipleOfBottomThreeThings(): number {
        return [...this.countsOfThings]
            .toSorted((a, b) => a[1] < b[1] ? -1 : 1)
            .slice(0, 3)
            .reduce((p, [id]) => p * Number.parseInt(id), 1);
    }
}
