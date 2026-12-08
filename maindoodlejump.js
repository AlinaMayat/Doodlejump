import { Character } from "./gameCharacter.js";
import { Book } from "./platformNormal.js";
import { Hat } from "./platformMovable.js";
import { Plate } from "./platformBreakable.js";

let myhatSpeed = 1.5;
const myCharacter = new Character(10, 20, 70, 124);

let platforms = [];
let nextPlatformY = 70;
let scrollSpeed = 0;


// Background
function setup() {
  createCanvas(500, 700);
  platforms.push(new Book(100, 370));
  platforms.push(new Hat(190, 220));
  platforms.push(new Plate(10, 160));
}

function draw() {
  background(153, 113, 67);
  

  // Character collision "invisinble" rectangle"
  let characterBottom = myCharacter.yPos + 600;
  let characterLeft = myCharacter.xPos + 210;
  let characterRight = myCharacter.xPos + 250;

  //spawn books
  if(characterBottom < nextPlatformY + 600) {
    let randomX = random (-10,250);
    platforms.push (new Book(randomX, nextPlatformY));
    nextPlatformY -= 105;
  }
  
  for(let platform of platforms){
    // hat movement
    if (platform instanceof Hat){
      platform.xPos += myhatSpeed;
      
      if(platform.xPos < 180 || platform.xPos >260)
        {
        myhatSpeed = -myhatSpeed;
      }
    }
    // hat colision
  if (platform instanceof Hat){
   let myHatTop = platform.yPos + 300;
   let myHatLeft = platform.xPos + 165;
   let myHatRight = platform.xPos + 235;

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
  }

    // Book collision
  if (platform instanceof Book) {
    let platformTop = platform.y + 250;
    let platformLeft = platform.x + 85;
    let platformRight = platform.x + 215;
    
    if(
      myCharacter.ySpeed > 0 &&
      characterBottom >= platformTop &&
      characterBottom - myCharacter.ySpeed <= platformTop &&
      characterRight > platformLeft &&
      characterLeft < platformRight
    ){
      myCharacter.yPos = platformTop - 600;
      myCharacter.ySpeed = -10;
  }
}
  // plate collision
  if (platform instanceof Plate){
  let platformTop = platform.y + 250;
  let platformLeft = platform.x + 80;
  let platformRight = platform.x + 215;
 if(
      myCharacter.ySpeed > 0 &&
      characterBottom >= platformTop &&
      characterBottom - myCharacter.ySpeed <= platformTop &&
      characterRight > platformLeft &&
      characterLeft < platformRight
    ){
      myCharacter.yPos = platformTop - 600;
      myCharacter.ySpeed = -10;
  }
}
  platform.draw();
}

  
  //function character
  myCharacter.yPos += myCharacter.ySpeed;
  myCharacter.ySpeed += myCharacter.gravity;
 

  // scrolling

 if(myCharacter.yPos < 0){
  scrollSpeed = 2.3;
  
  for (let platform of platforms) {
    if( platform instanceof Book) {
    platform.y += scrollSpeed;
    }
    
    if(platform instanceof Hat){
      platform.yPos += scrollSpeed;
    }

    if(platform instanceof Plate){
      platform.y += scrollSpeed;
    }
  }

nextPlatformY += scrollSpeed;
 }

  if (keyIsDown(LEFT_ARROW)) {
    myCharacter.xPos -= 10;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    myCharacter.xPos += 10;
  }
  myCharacter.draw();
  }
