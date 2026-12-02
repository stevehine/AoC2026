import { Waypoints } from "./waypoints";

describe("Some tests about travelling between waypoints", () => {
    it.each([["obbvb", 16], ["roygbv", 11], ["vbgyor", 30], ["vvvvvv", 35]])("The path `%s` should be `%s` in length", (path, length) => {
        const waypoints = new Waypoints([path]);
        expect(waypoints.DistanceTravelled).toBe(length);
    })
    it.each([["rybryb", 32], ["vrvbvg", 33], ["groovyyoyo", 55], ["roygbvroygbvroygbv", 103]])("The path `%s` should be `%s` in length", (path, length) => {
        const waypoints = new Waypoints([path]);
        expect(waypoints.MaximumPossibleDistance).toBe(length);
    })
})