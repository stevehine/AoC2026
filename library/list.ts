export class Lists {
    private readonly countsOfThings: { id: string, count: number }[] = [];
    constructor(data: string[]) {
        data.forEach(entry => {
            if (this.countsOfThings.some(item => item.id === entry)) {
                this.countsOfThings.find(item => item.id === entry)!.count += 1;
            } else
                this.countsOfThings.push({ id: entry, count: 1 });
        }
        );
    }

    public get multipleOfTopThreeThings(): number {
        return this.countsOfThings
            .toSorted((a, b) => a.count < b.count ? 1 : -1)
            .slice(0, 3)
            .reduce((p, c) => p * Number.parseInt(c.id), 1);
    }

    public get multipleOfBottomThreeThings(): number {
        return this.countsOfThings
            .toSorted((a, b) => a.count < b.count ? -1 : 1)
            .slice(0, 3)
            .reduce((p, c) => p * Number.parseInt(c.id), 1);
    }
}