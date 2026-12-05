import { Barcodes } from "./barcodes";

describe("Some tests about barcodes", () => {
    test("Given the example barcodes the minimum total instructions to send to the printer is 16", () => {
        const barcodes = new Barcodes(["rgbrgbrgbr",
            "?rv",
            "o??v???y",
            "??bg?v??",
            "??b?????",
            "???"]);

        expect(barcodes.totalInstructions).toBe(16);
        expect(barcodes.totalMassiveInstructions).toBe(16);
    })

    test("Given this example barcode the min instructions should be 3", () => {
        const barcodes = new Barcodes(["ryg"]);
        expect(barcodes.totalInstructions).toBe(3);
    })
})