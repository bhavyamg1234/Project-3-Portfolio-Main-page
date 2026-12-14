function sketch1(p) {
  p.setup = async function () {
   p.createCanvas(1920,1920);
    // load image and create a p5.js image object
    p.img = await p.loadImage('/assets/photo.png');
    
    // Draw the image.
  
   
  
  };
  p.draw = function () {
    p.image(p.img,100,200);
    p.textFont('Luminari');
    p.textSize(30);
    title= p.text("MJ Composite",1100,200)
   //paragraph
   p.fill(0)
   p.noStroke()
   p.textFont('Jazz LET');
   p.textSize(15);
   p.text("This is a composite I made of a classmate.",1000,300);
   p.text(" Everything but the background are photos taken by me",1000,320);
   p.text("I used photoshop to edit photos together!",1000,340);
   p.text("I really enjoyed the process of editing this work!",1000,360);
  
     

    
  };
  
  
     
}

// Run first p5 instance
new p5(sketch1);