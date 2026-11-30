// Function for first canvas
function sketch1(p) {
  p.setup = function () {
    p.createCanvas(1920, 800);
    p.background(216,0,0);
  };
  p.draw = function () {
    
  };
}

// Run first p5 instance
new p5(sketch1);

// Function for second canvas
function sketch2(p) {
  p.setup = function () {
    p.createCanvas(1920, 800);
    p.background(36,154,234);
    p.fill(0);
    p.stroke(255);
  };
  p.draw = function () {
   
  };
}

// Run second p5 instance
new p5(sketch2);

// Function for third canvas
function sketch3(p) {
  p.setup = function () {
    p.createCanvas(1920, 800);
    p.background(0);

  };
  p.draw = function () {
    //make green rectangle
    noStroke();
    fill(70,155,125);
    rect(240,400,480,800);
    //make red rectangle
    noStroke()
    fill(216,0,0)
    rect(720,400,480,800)
    //make pink rectangle
    noStroke()
    fill(214,41,132)
    rect(1200,400,480,800)
    //Make blue rectangle
    noStroke()
    fill(36,154,234)
    rect(1680,400,480,800)

  };
}

// Run second p5 instance
new p5(sketch3);