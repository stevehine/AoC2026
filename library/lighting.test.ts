import { Lighting } from "./lighting";

describe("Some tests about lighting meshes", () => {
    test("Assembling the grid so we can check the centerpoint", () => {
        const lighting = new Lighting(["7-8",
            "6-9,8",
            "1-4,6",
            "5-7,6,2",
            "9-2,4",
            "3-1",
            "8-3"]);

        expect(lighting.centerPoint).toBe(6);
    })
})