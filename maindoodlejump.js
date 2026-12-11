import { Character } from "./gameCharacter.js";
import { Book } from "./platformNormal.js";
import { Hat } from "./platformMovable.js";
import { Plate } from "./platformBreakable.js";
import Button from "./startButton.js";
import GameOver from "./loosingScene.js";

let button;
let GameOverScreen;
let gameStarted = false;
let gameOver = false;
let scrollingStarted = false;

let myCharacter = new Character(10, 20, 70, 124);

//Platforms array and positioning
let platforms = [];
let nextPlatformY = 70;
let scrollSpeed = 0;

// Background
function setup() {
  createCanvas(500, 700);

  button = new Button();
  GameOverScreen = new GameOver();
  
  //Starting platforms
  
  platforms.push(new Book(100, 370));
  platforms.push(new Hat(190, 220));
  platforms.push(new Plate(10, 160));
}

function draw() {
  background(153, 113, 67);

if(!gameStarted){
  button.draw();
  return;
}
if (gameOver){
  GameOverScreen.draw();
  return;
}
  // Character collision invisible rectangle
  let characterBottom = myCharacter.yPos + 600;
  let characterLeft = myCharacter.xPos + 210;
  let characterRight = myCharacter.xPos + 250;

  //Spawn random platforms
  //60% chance to spawn a book
  //30% chance to spawn a hat
  //10% chance to spawn a plate
if (characterBottom < nextPlatformY + 600) {
  let chance = random(1);

  if (chance < 0.6) {
    let randomX = random(-70, 320);
    platforms.push(new Book(randomX, nextPlatformY));
    nextPlatformY -= 140;

  } else if (chance < 0.9) {
    let randomX = random(-40, 250);
    platforms.push(new Hat(randomX, nextPlatformY));
    nextPlatformY -= 100;

  } else {
    let randomX = random(-70, 320);
    platforms.push(new Plate(randomX, nextPlatformY));
    nextPlatformY -= 130;
  }
}

  //process through every platform through arrays
  for (let platform of platforms) {
    // Hat movement and collision
    if (platform instanceof Hat) {
      platform.move();

      let myHatTop = platform.yPos + 300;
      let myHatLeft = platform.xPos + 165;
      let myHatRight = platform.xPos + 235;

     //Check that the character lands on 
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

    // Book collision invisible rectangle
    if (platform instanceof Book) {
      let platformTop = platform.y + 250;
      let platformLeft = platform.x + 85;
      let platformRight = platform.x + 215;

      //Collision detection 
      if (
        myCharacter.ySpeed > 0 &&
        characterBottom >= platformTop &&
        characterBottom - myCharacter.ySpeed <= platformTop &&
        characterRight > platformLeft &&
        characterLeft < platformRight
      ) {
        myCharacter.yPos = platformTop - 600;
        myCharacter.ySpeed = -10;
      }
    }

    // Plate collision invisible rectangle
    if (platform instanceof Plate && !platform.broken) {
      let platformTop = platform.y + 250;
      let platformLeft = platform.x + 80;
      let platformRight = platform.x + 215;

      if (
        myCharacter.ySpeed > 0 &&
        characterBottom >= platformTop &&
        characterBottom - myCharacter.ySpeed <= platformTop &&
        characterRight > platformLeft &&
        characterLeft < platformRight
      ) {
        myCharacter.yPos = platformTop - 600;
        myCharacter.ySpeed = -10;

        platform.broken = true;
      }
    }

   // Draw each platform and break the plate if jumped on
if (!(platform instanceof Plate) || !platform.broken) {
  platform.draw();
}
  }

  // Character movement and gravity
  myCharacter.yPos += myCharacter.ySpeed;
  myCharacter.ySpeed += myCharacter.gravity;

 if(myCharacter.yPos + 500 > height){
    gameOver = true;
    return;
  }

  // Scrolling
  if (myCharacter.yPos < -150) {
    scrollingStarted= true;
  }

    if(scrollingStarted){
      scrollSpeed = 2.9;
  
    for (let platform of platforms) {
      if (platform instanceof Book) {
        platform.y += scrollSpeed;
      }

      if (platform instanceof Hat) {
        platform.yPos += scrollSpeed;
      }

      if (platform instanceof Plate) {
        platform.y += scrollSpeed;
      }
    }

    nextPlatformY += scrollSpeed;
  }

  // Keyboard movement
  if (keyIsDown(LEFT_ARROW)) {
    myCharacter.xPos -= 10;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    myCharacter.xPos += 10;
  }

  // Draw character
  myCharacter.draw();
}
function mouseClicked(){
  if(!gameStarted){
    if(button.mouseClicked()){
      gameStarted =true;
    }
    return;
  }
    if(gameOver){
   if(GameOverScreen.mouseClicked()){
    resetGame();
    gameOver = false;

    }
    return;
  }
}
function resetGame(){
  myCharacter = new Character(10, 20, 70, 124);
  platforms= [];
  platforms.push(new Book(100, 370));
  platforms.push(new Hat(190, 220));
  platforms.push(new Plate(10,160));

  nextPlatformY = 70;
  scrollSpeed = 0;
  scrollingStarted = false;
}