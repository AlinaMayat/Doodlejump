export default class Hat {
  constructor(x, y) {
    this.xPos = x;
    this.yPos = y;
    
    this.speed = random(1, 2);

    this.leftLimit = x - 40;
    this.rightLimit = x + 40;
  }
 move() {
    this.xPos += this.speed;

 if (this.xPos < this.leftLimit || this.xPos > this.rightLimit) {
      this.speed = -this.speed;
    }
  }
  

  draw() {
    push();
    translate(this.xPos, this.yPos);

    fill(120, 150, 100);
    rect(165, 300, 70, 40);
    ellipse(200, 300, 70, 10);
    rect(155, 340, 90, 2);

    noFill();
    noStroke();
    rect(165, 296, 70, 50);

    pop();
  }
}
