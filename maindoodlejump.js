import { Character } from "./gameCharacter.js";
import { Book } from "./platformNormal.js";
import { Hat } from "./platformMovable.js";
import { Plate } from "./platformBreakable.js";

// Background
function setup() {
  createCanvas(500, 700);
}

//Character
const myCharacter = new Character(10, 20, 70, 124);

//Platforms
const myBook = new Book(100, 270);
const myBook2 = new Book(170, 170);

const myHat = new Hat(200, 200);
const myPlate = new Plate(200, 30);


function draw() {
  background(153, 113, 67);
  myCharacter.draw();
  myBook.draw();
myBook2.draw();

  myHat.draw();
  myPlate.draw();
  myCharacter.draw();

  //Start screen
  //3, 2, 1, GO!

  //losing screen
  //You Lost!

  // Character collision
  let characterBottom = myCharacter.yPos + 600;
  let characterLeft = myCharacter.xPos + 210;
  let characterRight = myCharacter.xPos + 250;

  // Book collision
  let bookTop = myBook.y + 250;
  let bookLeft = myBook.x + 85;
  let bookRight = myBook.x + 215;

  // Book collision
  if (
    myCharacter.ySpeed > 0 &&
    characterBottom >= bookTop &&
    characterBottom - myCharacter.ySpeed <= bookTop &&
    characterRight > bookLeft &&
    characterLeft < bookRight
  ) {
    myCharacter.yPos = bookTop - 600;
    myCharacter.ySpeed = -10;
  }

  // hat
  //function character
  myCharacter.yPos += myCharacter.ySpeed;
  myCharacter.ySpeed += myCharacter.gravity;
  if (myCharacter.yPos > 10) {
    myCharacter.ySpeed = -10;
  }

  if (keyIsDown(LEFT_ARROW)) {
    myCharacter.xPos -= 10;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    myCharacter.xPos += 10;
  }

}