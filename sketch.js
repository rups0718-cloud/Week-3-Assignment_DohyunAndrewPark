//Global Variables
let posX, posY, d;
let angle = -90;
let angleDir = 1;
let circleGrowing = true;


function setup() {

  //setup() only runs once
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
    colorMode(HSB, 360, 100, 100);
    background(60, 10 , 94);
  posX = width/2;
  posY = height/2;
  d = 50;

 
}

function draw() {



let hue = frameCount % 360;
// Draw a point at the center of the canvas
stroke(hue, 70, 100);
strokeWeight(2);
point(posX, posY);  // center point)
    // Animate angle between -90 and 90 degrees without typeof or window
  angle += angleDir * 1;
  if (angle >= 90) {
    angleDir = -1;
  }
  if (angle <= -90) {
    angleDir = 1;
  }
  var r = random(100, 2500);
  var dx = r * cos(angle);
  var dy = r * sin(angle);

point (posX + dx, posY + dy); // point at the angle
line (posX, posY, posX + dx, posY + dy); // line to angle point


rectMode(CENTER);
 // Rainbow stroke color

 stroke(hue, 100, 100); // circle outer layer
strokeWeight(3); //thickness
fill('ivory');
circle(posX, posY, d);
//
fill('black');
circle(posX, posY, d/2);
//
stroke('black');
strokeWeight(10);
fill('white'); 
rect(posX,posY,d/4);
push();
translate(posX, posY);
rotate(radians(45));
rect(0, 0, d/4, d/4);
pop();


if (circleGrowing) {
  d += 0.5;
  if (d >= 150) circleGrowing = false;
} else {
  d -= 0.5;
  if (d <= 50) circleGrowing = true;
}


}
