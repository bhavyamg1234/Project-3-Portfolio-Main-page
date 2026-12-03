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
    p.noStroke();
    p.fill(70,155,125);
    p.rect(0,0,480,800);
    //make red rectangle
    p.noStroke()
    p.fill(216,0,0)
    p.rect(480,0,480,800)
    //make pink rectangle
    p.noStroke()
    p.fill(214,41,132)
    p.rect(960,0,480,800)
    //Make blue rectangle
    p.noStroke()
    p.fill(36,154,234)
    p.rect(1440,0,480,800)

  };
}

// Run second p5 instance
new p5(sketch3);