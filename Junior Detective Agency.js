// Read values from input fields
let name = document.getElementById("detectiveName").value;
let skill = document.getElementById("skill").value;
let number = document.getElementById("agentNumber").value;

// Display details on the identity card
document.getElementById("name").textContent = name;
document.getElementById("power").textContent = "Skill: " + skill;
document.getElementById("number").textContent = "Agent: " + number;

// Update the detective status
document.getElementById("status").textContent = "Mission Ready";

// Change the profile image
document.getElementById("detective").src = "detective.png";
