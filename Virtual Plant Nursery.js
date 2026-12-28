let waterCount = 0;

function renamePlant() {
  let plantName = document.getElementById("plantName").value;
  document.getElementById("name").textContent = plantName;
}

function waterPlant() {
  if (waterCount < 3) {
    waterCount += 1;
  }

  document.getElementById("water").textContent = waterCount;

  if (waterCount === 1) {
    document.getElementById("plant").src = "sprout.png";
    document.getElementById("message").textContent = "Your seed has sprouted!";
  } else if (waterCount === 2) {
    document.getElementById("plant").src = "smallplant.png";
    document.getElementById("message").textContent = "Your plant is growing!";
  } else if (waterCount === 3) {
    let flower = document.getElementById("plantType").value;
    document.getElementById("plant").src = flower + ".png";
    document.getElementById("message").textContent = "Your flower has bloomed!";
  }
}

function resetPlant() {
  waterCount = 0;
  document.getElementById("water").textContent = 0;
  document.getElementById("plant").src = "seed.png";
  document.getElementById("message").textContent = "Water your seed!";
}