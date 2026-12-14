// Create the global variables: playing, video, and button.
// Set playing to false so the video loads in as paused.
let playing = false;
let video;
let button;

function setup() {
  // Use the noCanvas() function to remove the canvas.
  background(155,69,216)
  noCanvas();

  // Upload the video in the canvas's assets directory, and
  // use the createVideo() function to load in the video to the code.
  // This createVideo() function will build a p5.MediaElement class.
  // It's best to upload multiple video formats so the video
  // is visible within different browsers.
  video = createVideo(['/assets/Project 3 final line art.mp4', '/assets/Project 3 final line art.mp4']);
  video.size(800,400);
  video.position(5,200);

  // Create a button next to the video that says 'play.'
  button = createButton('play');
  button.position(200,620)

  // The button will call the toggleVid() function
  // whenever it is pressed.
  button.mousePressed(toggleVid);
  text1=createCanvas(400,400);
  text1.position(900,200)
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

function draw() {
  background(155,69,216);
   //Green Pepper Text
   //Title
   textFont('Luminari');
   textSize(30);
   text("Jump-Scare 2D Animation",10,30)
   //paragraph
   fill(0)
   noStroke()
   textFont('Jazz LET');
   textSize(15);
   text("I made this animation in my 2D animation class.",45,60);
   text(" I made it using Krita, a free drawing software!",45,75);
   text("This work is still a work in progress as I really",45,90);
   text("want to add color to this in the future!",45,105);
  
   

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
