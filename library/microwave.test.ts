import { Microwave } from "./microwave";

describe("Some tests about a microwave", () => {
    test("Given the microwave with these buttons; calculate the sum of the maximum number of values by pressing no more than 3 buttons", () => {
        const microwave = new Microwave(["[9] [*9] [/2] [1->9] [oct] [bksp]"]);
        expect(microwave.sumOfPossibleValuesManyPresses(Number.MAX_SAFE_INTEGER)).toBe(35332647);
    })

    test("Given the microwave with these buttons; calculate the sum of the maximum number of values by pressing as many buttons as possible", () => {
        const microwave = new Microwave(["[9] [*9] [/2] [1->9] [oct] [bksp]"]);
        expect(microwave.sumOfPossibleValuesManyPresses(3)).toBe(4268);
    })
});