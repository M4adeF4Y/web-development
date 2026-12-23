function showClue(clue) {
    document.getElementById("message").textContent = clue;
}

function hideClue() {
    document.getElementById("message").textContent = "Explore the treasure chests!";
}
let coins = 0;

function openchest(id, reward) {
    let chest = document.getElementById(id);
    if (chest.src.includes("t.closed.png")) {
        chest.src = "t.open.png";
        coins = coins + reward;
        document.getElementById("score").textContent = coins;
    }
}