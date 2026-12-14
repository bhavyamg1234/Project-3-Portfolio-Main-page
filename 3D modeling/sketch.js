
// Create the global variables: playing, video, and button.
// Set playing to false so the video loads in as paused.
let playing = false;
let video;
let button;

function setup() {
   // Use the noCanvas() function to remove the canvas.

  // Upload the video in the canvas's assets directory, and
  // use the createVideo() function to load in the video to the code.
  // This createVideo() function will build a p5.MediaElement class.
  // It's best to upload multiple video formats so the video
  // is visible within different browsers.
  video = createVideo(['/assets/greenpepperturntable', '/assets/greenpepperturntable.mp4']);
  video.size(800,400);
  video.position(5,200);

  // Create a button next to the video that says 'play.'
  button = createButton('play');
  button.position(200,620);

  // The button will call the toggleVid() function
  // whenever it is pressed.
  button.mousePressed(toggleVid);
  text1=createCanvas(400,400);
  text1.position(700,200)
}

function draw() {
  background(70,155,125);
   //Green Pepper Text
   //Title
   textFont('Luminari');
   textSize(30);
   text("Green Bell Pepper 3D Model",10,30)
   //paragraph
   fill(0)
   noStroke()
   textFont('Jazz LET');
   textSize(15);
   text("I made this model in my 3D Soft Modeling Class.",45,60);
   text("I used Autodesk Maya, Zbrush, and Substance ",45,75);
   text("to make this project. I really enjoyed making",45,90);
   text("this project and experimenting with painting",45,105);
   text("in Substance painter.",45,120);
   

}
function toggleVid() {
  // If the video is playing, pause the video with
  // the pause() method and make the button's text say 'play.'
  if (playing == true) {
    video.pause();
    button.html('play');

    // If the video is paused, play the video with
    // the loop() method and make the button's text say 'pause.'
  } else {
    video.loop();
    button.html('pause');
  }

  // Once the video playing status has been toggled,
  // switch playing to the opposite boolean value.
  playing = !playing;
}
