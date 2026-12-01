import * as readline from "node:readline";
import * as fs from "node:fs";
import { Lists } from "./library/lists";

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
            default:
                console.log("You need to tell me which day to run");
        }
    });