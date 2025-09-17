function setup() {
  createCanvas(400, 400);
  background(200)
  
  describe('A white circle on a gray background. The circle moves from left to right in a loop. It slows down when the mouse is pressed.');
}

function draw() {
  background(200);

  // Set the x variable based
  // on the current frameCount.
  let x = frameCount % 400;

  // If the mouse is pressed,
  // decrease the frame rate.
  if (mouseIsPressed === true) {
    frameRate(400);
  } else {
    frameRate(100);
  }

  // Use x to set the circle's
  // position.
  circle(x, 200, 100);
}