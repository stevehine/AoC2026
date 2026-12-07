export class Lighting {
    private readonly graph: Map<number, number[]> = new Map();
    constructor(data: string[]) {
        data.forEach(line => {
            const parts = line.split('-');
            const left = Number.parseInt(parts[0]);
            parts[1].split(',').map(it => Number.parseInt(it))
                .forEach(right => {
                    this.addOrAppend(left, right);
                    this.addOrAppend(right, left);
                })
        })
    }
    private addOrAppend(left: number, right: number): undefined {
        if (this.graph.has(left))
            this.graph.get(left)?.push(right);
        else
            this.graph.set(left, [right]);
    }

    public get centerPoint(): number {

        //pick a corner; anycorner
        const corners = [...this.graph].filter(it => it[1].length === 2).map(it => it[0]);
        const centerDistance = Math.sqrt(this.graph.size) - 1;
        const contenders = corners.flatMap(corner => this.getNodesFromCorner(corner, centerDistance));
        const counts: Map<number, number> = new Map();
        contenders.forEach(contender => {
            counts.set(contender, (counts.get(contender) ?? 0) + 1);
        })

        return [...counts].sort((a, b) => b[1] - a[1])[0][0];
    }
    private getNodesFromCorner(corner: number, distance: number): number[] {
        const visited: number[] = [];
        visited.push(corner);
        let nodes = [corner];
        for (var i = 0; i < distance; i++) {
            const nextNodes = nodes.flatMap(node => this.graph.get(node)!).filter(node => !visited.includes(node));
            nodes = [];
            nextNodes.forEach(node => {
                if (!visited.includes(node)) {
                    visited.push(node);
                    nodes.push(node);
                }
            });
        }
        return nodes;
    }
}