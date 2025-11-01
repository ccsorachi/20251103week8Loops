// Bouncing Ball with Loop 

let x, y;          
let dx = 3;        
let dy = 2;        
let rad = 8;       
let angle2 = 0;
let angle3 = 0;

function setup() {
  createCanvas(400, 400);
  noStroke();
  x = width / 2;
  y = height / 2;
}

function draw() {
  background('orange');

  // position
  x += dx;
  y += dy;

  // bounce off walls
  if (x > width - 30 || x < 30) dx *= -1;
  if (y > height - 30 || y < 30) dy *= -1;

  angle2 += 0.05;
  angle3 += 0.07;

  // shape and loop
  display(0, 100, 255, 12); 
}

function display(cR, cG, cB, numShapes) {
  // make the loop visible
  for (let i = numShapes; i > 0; i--) {
    let offSetX = mapSinAngle(-6, 6, angle2 + i * 0.4);
    let offSetY = mapSinAngle(-6, 6, angle3 + i * 0.4);
    
    fill(cR, cG, cB, 220 - i * 10);
    stroke('yellow');
    strokeWeight(1.5);
    circle(x + offSetX * i, y + offSetY * i, rad * i);
  }
}


function mapSinAngle(minVal, maxVal, angle) {
  return map(sin(angle), -1, 1, minVal, maxVal);
}

