export class Barcodes {
    private readonly barcodes: string[];
    constructor(data: string[]) {
        this.barcodes = data;
    }

    public get totalInstructions(): number {
        return this.barcodes
            .map(barcode => this.calculateMinInstructions(barcode))
            .reduce((p, c) => p + c, 0);

    }

    public get totalMassiveInstructions(): number {
        console.log(this.barcodes.join(''));
        return this.calculateMinInstructions(this.barcodes.join(''));
    }

    private calculateMinInstructions(barcode: string): number {
        const barcodeFactors: Map<string, number[]> = new Map();
        barcode.split('').forEach((code, index) => {
            if (code !== "?") {
                let factors: number[] = []
                if (barcodeFactors.keys().some(key => key === code))
                    factors = barcodeFactors.get(code)!;
                factors.push(index);
                barcodeFactors.set(code, factors);
            }
        })

        for (let i = 1; i < barcode.length; i++) {
            let success = true;
            [...barcodeFactors].forEach(entry => {
                entry[1].forEach(position => {
                    if (success) {
                        for (let p = position; p >= 0; p -= i) {
                            if ([...barcodeFactors].filter(b => b[0] !== entry[0]).flatMap(it => it[1]).includes(p)) {
                                success = false;
                                break;
                            }
                        }
                    }
                });
            })
            if (success) {

                //console.log(barcode, i);
                return i;
            }
        }
        console.log(barcode);
        return barcode.length;
    }
}