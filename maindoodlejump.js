import { Character } from "./gameCharacter.js";
import { Book } from "./platformNormal.js";
import { Hat } from "./platformMovable.js";
import { Plate } from "./platformBreakable.js";


let myhatSpeed = 1.5;
// Background
function setup() {
  createCanvas(500, 700);
}

//Character
const myCharacter = new Character(10, 20, 70, 124);

//Platforms
const myBook = new Book(100, 270);
const myBook2 = new Book(240, 170);

const myHat = new Hat(200, 20);
const myPlate = new Plate(10, 0);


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

  // Character collision "invisinble" rectangle"
  let characterBottom = myCharacter.yPos + 600;
  let characterLeft = myCharacter.xPos + 210;
  let characterRight = myCharacter.xPos + 250;

  // Book position "invisible rectangle"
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

  // Book2 collision
  let book2Top = myBook2.y + 250;
  let book2Left = myBook2.x + 85;
  let book2Right = myBook2.x + 215;

  if (
    myCharacter.ySpeed > 0 &&
    characterBottom >= book2Top &&
    characterBottom - myCharacter.ySpeed <= book2Top &&
    characterRight > book2Left &&
    characterLeft < book2Right
    ) {
    myCharacter.yPos = book2Top - 600;
    myCharacter.ySpeed = -10;
    }
  //hat
  myHat.xPos = myHat.xPos + myhatSpeed;
  if(myHat.xPos < 180 || myHat.xPos > 260) {
    myhatSpeed =- myhatSpeed;
  }

  // hat collision
   let myHatTop = myHat.yPos + 300;
   let myHatLeft = myHat.xPos + 165;
   let myHatRight = myHat.xPos + 235;
   if (
    myCharacter.ySpeed > 0 &&
    characterBottom >= myHatTop &&
    characterBottom - myCharacter.ySpeed <= myHatTop &&
    characterRight > myHatLeft &&
    characterLeft < myHatRight
    ) {
    myCharacter.yPos = myHatTop - 600;
    myCharacter.ySpeed = -10;
    }
   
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