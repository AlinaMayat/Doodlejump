
import { Character } from "./gameCharacter.js";
import { Book } from "./platformNormal.js";
import { Hat } from "./platformMovable.js";
import { Plate } from "./platformBreakable.js";

// Background
function setup() {
  createCanvas(500, 700);
}

<<<<<<< Updated upstream
const myCharacter = new Character(10, 20, 70, 124);
const myBook = new Book(100, 200);
=======
// Create Platforms and Character
const myCharacter = new Character(10, -100, 70, 124);
const myBook = new Book(100, 260);
>>>>>>> Stashed changes
const myHat = new Hat(200, 200);
const myPlate = new Plate(0,0);


 
function draw() {
  background(153, 113, 67);
  myCharacter.draw();

  myBook.draw();
  myHat.draw();
  myPlate.draw();
  myCharacter.draw();

  //Start screen
  //3, 2, 1, GO!

  //Character

  //Normal platform - Books

  //Moving platform - hat

  //Breaking platforms - Teacups/porcelain

  //losing screen
  //You Lost!


//function character
myCharacter.yPos += myCharacter.ySpeed;
myCharacter.ySpeed += myCharacter.gravity;
if(myCharacter.yPos > 10){
  myCharacter.ySpeed =- 10;
}

 if(keyIsDown(LEFT_ARROW)){
  myCharacter.xPos -= 10;
 }
 if (keyIsDown(RIGHT_ARROW)){
  myCharacter.xPos += 10;
 }
}
