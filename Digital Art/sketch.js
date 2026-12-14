function sketch1(p) {
  p.setup = async function () {
   p.createCanvas(1920,800);
    // load image and create a p5.js image object
    p.img = await p.loadImage('/assets/digitalart1.png');
    
    // Draw the image.
  
   
  
  };
  p.draw = function () {
    p.image(p.img,200,200);
    p.textFont('Luminari');
    p.textSize(30);
    title= p.text("Heart",600,200)
   //paragraph
   p.fill(0)
   p.noStroke()
   p.textFont('Jazz LET');
   p.textSize(15);
   p.text("I made this heart for my Creative Code Decker project.",500,250);
   p.text(" I used Medibang Paint to draw it!",500,270);
   p.text("I would like to animate this at some point!",500,290);
   p.text("And make it beat like a heart!",500,310);
  
     

    
  };
  
  
     
}

// Run first p5 instance
new p5(sketch1);

function draw() {

}