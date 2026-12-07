export class Microwave {
    private readonly buttons: string[];
    private readonly values: Map<number, number[]> = new Map();
    private readonly cache: Map<number, number[]> = new Map();
    constructor(data: string[]) {
        this.buttons = data[0].split(' ').map(button => button.slice(1, -1));
        this.values.set(0, [0]);
    }

    public sumOfPossibleValuesManyPresses(pressCount: number) {
        for (let i = 0; i < pressCount; i++) {
            let newNumber = false;
            const nextNumbers = [...this.values]
                .filter(it => it[1].includes(i))
                .flatMap(it => this.pressButtons(it[0]));

            nextNumbers.forEach(num => {
                if (this.values.has(num)) {
                    if (!this.values.get(num)?.includes(i + 1))
                        this.values.get(num)?.push(i + 1);
                } else {
                    if (num <= 9999) {
                        newNumber = true;
                        this.values.set(num, [i + 1]);
                    }
                }
            });

            if (!newNumber) {

                console.log(i);
                break;
            }

        }
        return [...this.values].reduce((p, c) => p + c[0], 0);
    }

    private pressButtons(value: number): number[] {
        if (this.cache.has(value))
            return this.cache.get(value)!;

        const outputValues = this.buttons.map(button => {
            if (button === "oct")
                return Number.parseInt(value.toString(8));
            if (button === "bksp")
                return Math.floor(value / 10);
            if (button.includes("->")) {
                let values = button.split("->");
                return Number.parseInt(value.toString().replaceAll(values[0], values[1]));
            }
            if (button.startsWith("*")) {
                return Number.parseInt(button.slice(1)) * value;
            }
            if (button.startsWith("/")) {
                return Math.floor(value / Number.parseInt(button.slice(1)));
            }

            return (value * 10 + Number.parseInt(button))
        });

        this.cache.set(value, outputValues);
        return outputValues;
    }
}