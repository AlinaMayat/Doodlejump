export default class Button{
constructor(){
  this.x = 100;
  this.y = 300;
  this.height = 60;
  this.width = 300;
  }

  draw(){
  fill(100,200,100);
  rect(this.x, this.y, this.width, this.height, 20);

  textSize(16);
  fill(0);
  textAlign(CENTER);
  text('Start', 250, 325);
  textAlign(CENTER);
  text('Game!', 250, 345);
}
mouseClicked(){
  if(
    mouseX> this.x &&
    mouseX < this.x + this.width &&
    mouseY > this.y &&
    mouseY < this.y + height
  ){
    return true;
  }
  return false;
}
}
