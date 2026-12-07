export class Character {
  constructor(start) {
    this.x = start.x;
    this.y = start.y;
    this.width = 60;
    this.height = 60;
    this.lives = 4;
  }

  moveTo(x, y) {
    this.x = x;
    this.y = y;
  }
}
