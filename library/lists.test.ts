import { Lists } from "./lists";

describe("Some tests about lists", () => {
    test("A nice test", () => {
        const lists = new Lists(["57",
            "57",
            "55",
            "57",
            "76",
            "78",
            "57",
            "45",
            "43",
            "78",
            "43",
            "76",
            "43",
            "78",
            "57",
            "45",
            "57",
            "76",
            "43",
            "43",
            "76"])
        expect(lists.multipleOfTopThreeThings).toBe(186276);
        expect(lists.multipleOfBottomThreeThings).toBe(193050);
    });
});