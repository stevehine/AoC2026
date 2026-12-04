import { Forest } from "./forest";

describe("Some tests about forests", () => {
    test("The forest has 5 trees", () => {
        const forest = new Forest(["#.#.#",
            ".....",
            "#.#.#",
            ".....",
            "#.#.#"]);
        expect(forest.numberOfSquares).toBe(5);
    })
})