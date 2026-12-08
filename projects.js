const buttons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
const count = document.getElementById("count");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Move the green look to the clicked button
    buttons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    const type = button.dataset.filter;
    let shown = 0;

    // Show or hide each card
    cards.forEach(function (card) {
      const match = type === "all" || card.dataset.type === type;
      card.classList.toggle("hidden", !match);
      if (match) shown++;
    });

    // Update the number next to "All projects"
    count.textContent = shown;
  });
});