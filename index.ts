import * as readline from "node:readline";
import * as fs from "node:fs";
import { Lists } from "./library/lists";
import { Waypoints } from "./library/waypoints";
import { Forest } from "./library/forest";
import { Barcodes } from "./library/barcodes";
import { Microwave } from "./library/microwave";
import { Lighting } from "./library/lighting";

const input: string[] = [];

readline
    .createInterface({
        input: fs.createReadStream(`inputs/${process.argv[2]}`),
        terminal: false,
    })
    .on("line", function (line) {
        input.push(line);
    })
    .on("close", function () {
        switch (process.argv[2]) {
            case "day1":
                {
                    const lists = new Lists(input);
                    console.log(`Multiple of Top 3: ${lists.multipleOfTopThreeThings}`);
                    console.log(`Multiple of Bottom 3: ${lists.multipleOfBottomThreeThings}`);

                }
                break;
            case "day2":
                {
                    const waypoints = new Waypoints(input);
                    console.log(`Distance Travelled: ${waypoints.DistanceTravelled}`);
                    console.log(`Maximum Possible Distance: ${waypoints.MaximumPossibleDistance}`);
                    break;
                }
            case "day3":
                {
                    const forest = new Forest(input);
                    console.log(`Squares: ${forest.numberOfSquares}`);
                    console.log(`Rotatable Squares: ${forest.numberOfRotatableSquares}`);
                    break;
                }
            case "day4":
                {
                    const barcodes = new Barcodes(input);
                    console.log(`Min Instructions: ${barcodes.totalInstructions}`);
                    console.log(`Min big barcode Instructions: ${barcodes.totalMassiveInstructions}`);
                    break;
                }
            case "day5":
                {
                    const microwave = new Microwave(input);
                    console.log(`total after 3 rounds: ${microwave.sumOfPossibleValuesManyPresses(3)}`);
                    const microwave2 = new Microwave(input);
                    console.log(`total after many rounds: ${microwave2.sumOfPossibleValuesManyPresses(Number.MAX_SAFE_INTEGER)}`);
                    break;
                }
            case "day6":
                {
                    const lighting = new Lighting(input);
                    console.log(`Center point is: ${lighting.centerPoint}`);
                    break;
                }
            default:
                console.log("You need to tell me which day to run");
        }
    });