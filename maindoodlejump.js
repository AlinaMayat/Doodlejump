
import { Character } from "./gameCharacter.js";
import { Book } from "./platformNormal.js";
import { Hat } from "./platformMovable.js";
import { Plate } from "./platformBreakable.js";

// Background
function setup() {
  createCanvas(500, 700);
}

// Create objects
const myCharacter = new Character(10, -100, 70, 124);
const myBook = new Book(100, 260);
const myHat = new Hat(200, 200);
const myPlate = new Plate(0, 0);

function draw() {
  background(153, 113, 67);

  // Character movement
  myCharacter.yPos += myCharacter.ySpeed;
  myCharacter.ySpeed += myCharacter.gravity;

  // Character collision position
  let characterBottom = myCharacter.yPos + 600;
  let characterLeft = myCharacter.xPos + 196;
  let characterRight = myCharacter.xPos + 266;

  // Book collision position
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

  // Move left and right
  if (keyIsDown(LEFT_ARROW)) {
    myCharacter.xPos -= 10;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    myCharacter.xPos += 10;
  }

  // Draw platforms
  myBook.draw();
  myHat.draw();
  myPlate.draw();

  // Draw character
  myCharacter.draw();
}

// Jump with SPACE
function keyPressed() {
  if (key === " " && myCharacter.ySpeed === 0) {
    myCharacter.ySpeed = -10;
  }
}
