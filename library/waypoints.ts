export class Waypoints {
    private readonly waypoints: string = "roygbv"
    private readonly optimumPath: string[] = "rvbgyo".split('');
    private readonly directions: number[];
    constructor(data: string[]) {
        this.directions = data[0].split('').map(waypoint => this.waypoints.indexOf(waypoint));
    }
    public get DistanceTravelled() {
        let currentWaypoint = 0;

        return this.directions

            .reduce((steps, waypoint) => {
                const dist = waypoint - currentWaypoint;
                currentWaypoint = waypoint;
                return steps + (dist <= 0 ? dist + 6 : dist);
            }, 0);

    }

    public get MaximumPossibleDistance() {
        let currentWaypoint = 0;
        return this.optimumPath
            .map(waypoint => this.waypoints.indexOf(waypoint))
            .reduce((steps, possibleWaypoint) => {
                if (!this.directions.includes(possibleWaypoint))
                    return steps;

                let visitCount = this.directions.filter(it => it === possibleWaypoint).length;
                const dist = possibleWaypoint - currentWaypoint;
                currentWaypoint = possibleWaypoint;
                return steps + (dist <= 0 ? dist + 6 : dist) + (6 * (visitCount - 1));
            }, 0)
    }
}