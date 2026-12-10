export default class GameOver {
  constructor(){
    this.x = 200;
    this.y = 340;
    this.width = 200;
    this.height = 60;
  }


 draw(){
 fill(200,50,20);
  textSize(30);
  text('LOOOSER!', 300, 300);  
  
  rect(this.x, this.y, this.width, this.height,30);

  fill(0);
  text('Start over?', 300, 380);
  pop();
}
 mouseClicked(){
    if (mouseX > this.x && mouseX < this.x + this.width && mouseY > this.y && mouseY < this.y + this.height)
      { 
     return true;
     }
     return false;
    }
  }