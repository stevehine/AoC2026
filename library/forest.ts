export class Forest {
    private readonly trees: { x: number, y: number }[] = []
    constructor(data: string[]) {
        data.forEach((row, y) => {
            row.split('').forEach((cell, x) => {
                if(cell==='#')
                    this.trees.push({ x, y })
            });
        });
    }

    public get numberOfSquares(): number {
        let squareCount = 0;
        this.trees.forEach(tree => {
            const treesOnLine = this.trees.filter(it => it.y === tree.y && it.x > tree.x);

            treesOnLine.forEach(potential => {
                var gap = potential.x - tree.x;
                if (this.trees
                    .some(it => it.x === tree.x && it.y === tree.y + gap)
                    && this.trees
                        .some(it => it.x === potential.x && it.y === potential.y + gap)) {
                    squareCount++;
                }
            })
        });
        return squareCount;
    }

    public get numberOfRotatableSquares(): number {
        let squareCount = 0;
        this.trees.forEach(tree => {
            const treesToCheck = this.trees.filter(it => it.y >= tree.y && it.x > tree.x);

            treesToCheck.forEach(potential => {
                const gapx = potential.x - tree.x;
                const gapy = potential.y - tree.y;
                if (this.trees
                    .some(it => it.x === tree.x - gapy && it.y === tree.y + gapx)
                    && this.trees
                        .some(it => it.x === potential.x - gapy && it.y === potential.y + gapx)) {
                    squareCount++;
                }
            })
        });
        return squareCount;
    }
}