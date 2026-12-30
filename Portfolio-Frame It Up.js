const buttons = document.querySelectorAll(".filter-btn");
const panels = document.querySelectorAll("[data-category]");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const selected = btn.dataset.filter;

        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        panels.forEach((panel) => {
            if (selected === "Home") {
                panel.style.display = panel.dataset.category === "Home" ? "block" : "none";
            } else {
                panel.style.display = panel.dataset.category === selected ? "block" : "none";
            }
        });
    });
});
