function setup() {
  createCanvas(400, 400, WEBGL);

  //R,G & B values
  background(240,205, 0);
  
  describe('a canvas with yellow background.')
}

function draw() {
  //Draw the sphere.
  sphere(100);
  
  //Enable orbiting with the mouse.
  orbitControl();
}