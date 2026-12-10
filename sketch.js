let img;
let img2;

//rectangle mouse scale
let section1X = 480;
let section1Y = 800;
let section2X = 480;
let section2Y = 800;
let section3X = 480;
let section3Y = 800;
let section4X = 480;
let section4Y = 800;

 


// Function for first canvas
function sketch1(p) {
  p.setup = async function () {
    p.createCanvas(1920, 800);
    p.background(216,0,0);
    // load image and create a p5.js image object
    p.img = await p.loadImage('/assets/introdraw.png');
    // Draw the image.
    p.image(p.img,0,0);
     p.eyeRender();
  };
  p.draw = function () {
   
  };
  p.eyeRender = function () {
      //update pupil related to mouse position
      p.leftEyeX = p.map(p.mouseX, 0, p.width/4, 110, 140,true);
      p.leftEyeY = p.map(p.mouseY, 0, p.height, 150, 200, true);
      p.rightEyeX = p.map(p.mouseX,0, p.width/2,260, 290,true);
      p.rightEyeY = p.map(p.mouseY, 0, p.height, 150, 200, true);
      //draw eyeballs
      p.noStroke();
      p.fill(0);
      p.ellipse(p.leftEyeX, p.leftEyeY ,50.947 , 50.947 );
      p.ellipse(p.rightEyeX, p.rightEyeY,50.947 , 50.947);
      // draw pupil
      p.fill(255);
      p.ellipse(p.leftEyeX, p.leftEyeY, 43.1673 ,43.1673 );
      p.ellipse(p.rightEyeX, p.rightEyeY, 43.1673 ,43.1673 );
      // draw ring around eye to clean up look
      p.noStroke();
      p.fill(0);
      p.ellipse(p.leftEyeX ,p.leftEyeY, 30.8861, 30.8861);
      p.ellipse(p.rightEyeX, p.rightEyeY, 30.8861, 30.8861);
   }
}

// Run first p5 instance
new p5(sketch1);

// Function for second canvas
function sketch2(p) {
  p.setup = async function () {
    p.createCanvas(1920, 800);
    p.background(36,154,234);
    p.fill(0);
    p.stroke(255);
    // load image and create a p5.js image object
    p.img2 = await p.loadImage('/assets/aboutpage.png');
    //Draw image 
    p.image(p.img2,0,0)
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
    p.rect(0,0,section1X,section1Y);
    //make red rectangle
    p.noStroke();
    p.fill(216,0,0);
    p.rect(480,0,section2X,section2Y);
    //make pink rectangle
    p.noStroke();
    p.fill(214,41,132);
    p.rect(960,0,section3X,section3Y);
    //Make blue rectangle
    p.noStroke();
    p.fill(155,69,216);
    p.rect(1440,0,section4X,section4Y);
    if (p.mouseY > 700 && p.mouseY < 900) {
      if (p.mouseX > 430 && p.mouseX < 530) {
      section1X = section1X + 0.5;
      section1Y = section1Y + 1;
      //second rectangle
      section2X = section2X - 0.5;
      section2Y = section2Y - 1;
      //third rectangle
      section3X = section3X - 0.5;
      section3Y = section3Y - 1;
      
     } else if (p.mouseX > 530 && p.mouseX < 630) {
      section2X = section2X + 0.5;
      section2Y = section2Y + 1;
      
      section1X = section1X - 0.5;
      section1Y = section1Y - 1;
      section3X = section3X - 0.5;
      section3Y = section3Y - 1;
      
    } else if (p.mouseX > 630 && p.mouseX < 730) {
      section3X = section3X + 0.5;
      section3Y = section3Y + 1;
      
      section1X = section1X - 0.5;
      section1Y = section1Y - 1;
      section2X = section2X - 0.5;
      section2Y = section2Y - 1;
      } else {
      section1X = section1X - 0.5;
      section1Y = section1Y - 1;
      section2X = section2X - 0.5;
      section2Y = section2Y - 1;
      section3X = section3X - 0.5;
      section3Y = section3Y - 1;
    }
  } else {
    section1X = section1X - 0.5;
    section1Y = section1Y - 1;
    section2X = section2X - 0.5;
    section2Y = section2Y - 1;
    section3X = section3X - 0.5;
    section3Y = section3Y - 1;
  }

  if (section1X > 490) {
    section1X = 490;
  } else if (section1X < 480) {
    section1X = 480;
  }

  if (section1Y > 820) {
    section1Y = 820;
  } else if (section1Y < 800) {
    section1Y = 800;
  }

  if (section2X > 490) {
    section2X = 490;
  } else if (section2X < 480) {
    section2X = 480;
  }

  if (section2Y > 820) {
    section2Y = 820;
  } else if (section2Y < 800) {
    section2Y = 800;
  }
  if (section3X > 490) {
    section3X = 490;
  } else if (section3X < 480) {
    section3X = 480;
  }

  if (section3Y > 820) {
    section3Y = 820;
  } else if (section3Y < 800) {
    section3Y = 800;
  }
  if (section3X > 490) {
    section3X = 490;
  } else if (section3X < 400) {
    section3X = 400;
  }

  if (section4Y > 820) {
    xsection4Y = 820;
  } else if (section4Y < 800) {
    section4Y = 800;
  }

  };
}

// Run second p5 instance
new p5(sketch3);