let img;
let img2;
let img3;
let img4;

let leftEyeX;
let leftEyeY;
let rightEyeX;
let rightEyeY;

//rectangle mouse scale
let section1X = 300;
let section1Y = 600;
let section2X = 300;
let section2Y = 600;
let section3X = 300;
let section3Y = 600;
let section4X = 300;
let section4Y = 600;




// Function for first canvas
function sketch1(p) {
  p.setup = async function () {
   p.createCanvas(1920, 800);
    p.background(216,0,0);
    // load image and create a p5.js image object
    p.img = await p.loadImage('/assets/introdraw.png');
    // Draw the image.
    p.image(p.img,0,0);
   
  
  };
  p.draw = function () {
    //update pupil related to mouse position
     //whites ofeye
     p.background(216,0,0)
     p.image(p.img,0,0);
     
    //left eye
    let xc = p.constrain(p.mouseX, 680, 720);
    let xs = p.constrain(p.mouseY, 350,370);
    p.fill(0);
    p.circle(xc,xs,100);
    p.fill(255);
    p.circle(xc,xs,80);
    p.fill(0);
    p.circle(xc,xs,60);

    //right eye
     let xc2 = p.constrain(p.mouseX, 1198, 1234);
    let xs2 = p.constrain(p.mouseY, 350,370);
    p.fill(0);
    p.circle(xc2,xs2,100);
    p.fill(255);
    p.circle(xc2,xs2,80);
    p.fill(0);
    p.circle(xc2,xs2,60);

    
  };
  
  
     
}

// Run first p5 instance
new p5(sketch1);

// Function for second canvas
function sketch2(p) {
  p.setup = async function () {
    cavas2=p.createCanvas(1920, 800);
    p.background(36,154,234);
    p.fill(0);
    p.stroke(255);
    // load image and create a p5.js image object
    p.img2 = await p.loadImage('/assets/aboutpage.png');
    //Draw image 
    p.image(p.img2,0,0)
   
    
  
  
  };
  p.draw = function () {
    //title
    p.textFont('Luminari');
    p.textSize(90);
    p.text("About",1400,100);
    
    p.fill(0)
    p.noStroke()
    p.textFont('Jazz LET');
    p.textSize(30);
    p.text("I wanted to create a portfolio website with multiple",1200,250);
    p.text("canvases and working links.This work required ",1200,300)
    p.text("extensive research into P5.js and experimentation ",1200,350)
    p.text("with techniques.I spent a lot of time in Adobe Illustrator ",1200,400)
    p.text("aking my illustrations and cover art. I leaned into the ",1200,450)
    p.text("into the concept of antiquity for this piece! I really",1200,500)
     p.text("enjoyed making artwork based on statues.Each link leads",1200,550)
    p.text("to a separate page for the portfolio artworks!",1200,600)

    

  };
}

// Run second p5 instance
new p5(sketch2);

// Function for third canvas
function sketch3(p) {
  p.setup = async function () {
    p.createCanvas(1920, 800);
    p.background(0);
    p.img3 = await p.loadImage('/assets/firstsubimage.png');
    p.img4 = await p.loadImage('/assets/secondsubimage.png');
    p.img5 = await p.loadImage('/assets/thirdsubimage.png');
    p.img6 = await p.loadImage('/assets/fourthsubimage.png');

    //Link1
    let link
    p.link= p.createA('https://bhavyamg1234.github.io/Project-3-Portfolio-Main-page/3D%20modeling/', '3D Modeling', '_blank');
    p.link.position(465,2560);
    p.link.style('font-size', '30px');
    p.link.style('color','#ffffff');
    p.link.style('font-family', 'fantasy');

    //link2
    let link2
    p.link2= p.createA('https://bhavyamg1234.github.io/Project-3-Portfolio-Main-page/Photography/', 'Photography', '_blank');
    p.link2.position(750,2560);
    p.link2.style('font-size', '30px');
    p.link2.style('color','#ffffff');
    p.link2.style('font-family', 'fantasy');

    let link3
    p.link3= p.createA('https://bhavyamg1234.github.io/Project-3-Portfolio-Main-page/Digital%20Art/', 'Digital Art', '_blank');
    p.link3.position(1055,2560);
    p.link3.style('font-size', '30px');
    p.link3.style('color','#ffffff');
    p.link3.style('font-family', 'fantasy');

    let link4;
    p.link4= p.createA('https://bhavyamg1234.github.io/Project-3-Portfolio-Main-page/2D%20Animation/', '2DAnimation', '_blank');
    p.link4.position(1360,2560);
    p.link4.style('font-size', '30px');
    p.link4.style('color','#ffffff');
    p.link4.style('font-family', 'fantasy');

  };
  p.draw = function () {
    //make green rectangle
    p.noStroke();
    p.fill(70,155,125);
    p.rect(361.0318,100,section1X,section1Y);
    p.image(p.img4,210.0086,-200);

    //square border
    p.noFill();
    p.stroke(70,155,125);
    p.strokeWeight(4);
    p.rect(400,720,250,60)
    
    
    //make orange rectangle
    p.noStroke();
    p.fill(255,169,92);
    p.rect(662.0086,100,section2X,section2Y);
    // Draw the image.
    p.image(p.img3,500.0086,0);
    //square border
    p.noFill();
    p.stroke(255,169,92);
    p.strokeWeight(4);
    p.rect(690,720,250,60)
    //make pink rectangle
    p.noStroke();
    p.fill(214,41,132);
    p.rect(962.9854,100,section3X,section3Y);
    p.image(p.img5,846.0086,-200);
     //square border
    p.noFill();
    p.stroke(214,41,132);
    p.strokeWeight(4);
    p.rect(988,720,250,60)
    //Make purple rectangle
    p.noStroke();
    p.fill(155,69,216);
    p.rect(1263.962,100,section4X,section4Y);
    p.image(p.img6,1130.0086,-160)
     //square border
    p.noFill();
    p.stroke(155,69,216);
    p.strokeWeight(4);
    p.rect(1290,720,250,60)
    
    if (p.mouseY > 10 && p.mouseY < 650) {
      if (p.mouseX > 360 && p.mouseX < 663) {
      section1X = section1X + 0.5;
      section1Y = section1Y + 1;
      //second rectangle
      section2X = section2X - 0.5;
      section2Y = section2Y - 1;
      //third rectangle
      section3X = section3X - 0.5;
      section3Y = section3Y - 1;
     //4th rectangle
      section4X = section4X - 0.5;
      section4Y = section4Y - 1;
      
     } else if (p.mouseX > 663 && p.mouseX < 962) {
      section2X = section2X + 0.5;
      section2Y = section2Y + 1;
      
      section1X = section1X - 0.5;
      section1Y = section1Y - 1;
      section3X = section3X - 0.5;
      section3Y = section3Y - 1;
      section4X = section4X - 0.5;
      section4Y = section4Y - 1;
      
    } else if (p.mouseX > 962 && p.mouseX < 1263) {
      section3X = section3X + 0.5;
      section3Y = section3Y + 1;
      
      section1X = section1X - 0.5;
      section1Y = section1Y - 1;
      section2X = section2X - 0.5;
      section2Y = section2Y - 1;
      section4X = section4X - 0.5;
      section4Y = section4Y - 1;

      } else if (p.mouseX > 1262 && p.mouseX < 1563) {
      section4X = section4X + 0.5;
      section4Y = section4Y + 1;
      
      section1X = section1X - 0.5;
      section1Y = section1Y - 1;
      section2X = section2X - 0.5;
      section2Y = section2Y - 1;
      section3X = section3X - 0.5;
      section3Y = section3Y - 1;
      
    
     } else {
    section1X = section1X - 0.5;
    section1Y = section1Y - 1;
    section2X = section2X - 0.5;
    section2Y = section2Y - 1;
    section3X = section3X - 0.5;
    section3Y = section3Y - 1;
    }
    
  }
  if (section1X > 310) {
    section1X = 310;
  } else if (section1X < 300) {
    section1X = 300;
  }

  if (section1Y > 620) {
    section1Y = 620;
  } else if (section1Y < 600) {
    section1Y = 600;
  }

  if (section2X > 310) {
    section2X = 310;
  } else if (section2X < 300) {
    section2X = 300;
  }

  if (section2Y > 620) {
    section2Y = 620;
  } else if (section2Y < 600) {
    section2Y = 600;
  }
  if (section3X > 310) {
    section3X = 310;
  } else if (section3X < 300) {
    section3X = 300;
  }

  if (section3Y > 620) {
    section3Y = 620;
  } else if (section3Y < 600) {
    section3Y = 600;
  }
  if (section4X > 310) {
    section4X = 310;
  } else if (section4X < 300) {
    section4X = 300;
  }

  if (section4Y > 620) {
    section4Y = 620;
  } else if (section4Y < 600) {
    section4Y = 600;
  }

  };
 
}



// Run second p5 instance
new p5(sketch3);