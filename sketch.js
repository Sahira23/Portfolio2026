
// This creates the dotted sparkles that follow the mouse.

let canvas;
let smalldots = [];
let colors = ["deeppink", "silver", "white"];

// this Creates a canvas that covers the browser window.
function setup() {
  canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("sketch-holder");
}

// this clears canvas and updates the particles each frames.
function draw() {
  clear();
  particleRender();
}

// this moves, draws and removes the particles
function particleRender() {
  for (let i = smalldots.length - 1; i >= 0; i--) {
    let dot = smalldots[i];

    dot.x = dot.x + dot.speedX;
    dot.y = dot.y + dot.speedY;
    dot.size = dot.size - 0.2;

    if (dot.sparkle == true) {
      stroke(dot.color);
      strokeWeight(2);
      line(dot.x - dot.size, dot.y, dot.x + dot.size, dot.y);
      line(dot.x, dot.y - dot.size, dot.x, dot.y + dot.size);
    } else {
      noStroke();
      fill(dot.color);
      ellipse(dot.x, dot.y, dot.size, dot.size);
    }

    if (dot.size <= 0) {
      smalldots.splice(i, 1);
    }
  }
}

// this create a small dot whenever the mouse moves.
function mouseMoved() {
  let dottrail = {
    x: mouseX,
    y: mouseY,
    speedX: random(-1, 1),
    speedY: random(-1, 1),
    size: random(5, 10),
    color: random(colors),
    sparkle: false
  };

  smalldots.push(dottrail);
}

// this is the 12 sparkles when the mouse is clicked.
function mousePressed() {
  for (let i = 0; i < 12; i++) {
    let sparkles = {
      x: mouseX,
      y: mouseY,
      speedX: random(-4, 4),
      speedY: random(-4, 4),
      size: random(6, 12),
      color: random(colors),
      sparkle: true
    };

    smalldots.push(sparkles);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
