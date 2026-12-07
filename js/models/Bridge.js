import { DIRECTIONS } from "../constants/Directions.js";

const LANES = [200, 260];
const START = { x: 230, y: 600 };
const FIRST_ROW_Y = 100;
const ROWS = 10;
const ROW_STEP = 50;
const GOAL_Y = 50;

export class Bridge {
  constructor() {
    this.start = START;
    this.glasses = [];

    for (let row = 0; row < ROWS; row++) {
      const y = FIRST_ROW_Y + row * ROW_STEP;
      const breakableLane = Math.round(Math.random());

      LANES.forEach((x, lane) => {
        this.glasses.push({
          x,
          y,
          color: "DimGrey",
          isBreakable: lane === breakableLane,
        });
      });
    }
  }

  step(x, y, direction) {
    const atStart = x === START.x && y === START.y;
    if (direction === DIRECTIONS.UP && atStart) {
      return { outcome: "blocked", x, y };
    }

    let newX = x;
    if (direction === DIRECTIONS.LEFT) newX = LANES[0];
    if (direction === DIRECTIONS.RIGHT) newX = LANES[1];
    const newY = y - ROW_STEP;

    const insideBridge = newY >= GOAL_Y && newY <= START.y;
    const onValidColumn = newX === START.x || LANES.includes(newX);
    if (!insideBridge || !onValidColumn) {
      return { outcome: "blocked", x, y };
    }

    const glass = this.glasses.find((g) => g.x === newX && g.y === newY);
    if (glass && glass.isBreakable) {
      glass.color = "black";
      return { outcome: "fell", x: START.x, y: START.y };
    }

    if (newY === GOAL_Y && LANES.includes(newX)) {
      return { outcome: "won", x: newX, y: newY };
    }

    return { outcome: "moved", x: newX, y: newY };
  }

  draw(ctx) {
    this.glasses.forEach((glass) => {
      ctx.fillStyle = glass.color;
      ctx.fillRect(glass.x, glass.y, 50, 40);
    });
  }
}
