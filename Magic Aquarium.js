let fishScale = 1;
let fishAngle = 0;

function changewater() {
    document.getElementById("Aquarium").style.backgroundColor = "purple";
    document.getElementById("Message").textContent = "The water color has changed";
}

function changesize() {
    fishScale = fishScale === 1 ? 1.5 : 1;
    document.getElementById("Fish").style.transform = `scale(${fishScale}) rotate(${fishAngle}deg)`;
    document.getElementById("Message").textContent = "The fish is growing";
}

function rotate() {
    fishAngle += 50;
    document.getElementById("Fish").style.transform = `scale(${fishScale}) rotate(${fishAngle}deg)`;
    document.getElementById("Message").textContent = "The fish is turning";
}

function showcreature() {
    document.getElementById("Fish").style.display = "block";
    document.getElementById("Message").textContent = "The fish appeared";
}

function hidecreature() {
    document.getElementById("Fish").style.display = "none";
    document.getElementById("Message").textContent = "The fish is hiding";
}