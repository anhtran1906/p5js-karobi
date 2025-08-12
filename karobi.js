

function setup() {
    createCanvas(400, 400);
    colorMode(HSB, 360, 100, 100);
  }

  function draw() {
    background("antiquewhite");
   
    let numCircle = random(1,10);
    while(numCircle > 0) {
      circle(random(width), random(height), 50);
    //   line(random(width), random(height), random(width), random(height));
      stroke(random(360), random(100), random(100));
      strokeWeight(random(1,5));
      numCircle--;
    }
  }
  