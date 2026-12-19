// Function to check temperature
function checkEgg(temperature) {
  if (temperature < 30) {
    return "Too cold!";
  } else if (temperature > 35) {
    return "Too hot!";
  } else {
    return "Ready to hatch!";
  }
}

// Check three dinosaur eggs
let egg1 = checkEgg(25);
let egg2 = checkEgg(32);
let egg3 = checkEgg(40);

