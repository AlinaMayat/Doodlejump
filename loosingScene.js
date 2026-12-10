
function draw(){
 fill(200,50,20);
  textSize(30);
  text('LOOOSER!', 220, 300);  
  
  rect(200, 340, 200, 60,30);

  fill(0);
  text('Start over?', 230, 380);
  
}
function mouseClicked(){
    if (mouseX > 200 && mouseX < 400 && mouseY > 340 && mouseY < 370){ 
     console.log("hej");
     }
    }