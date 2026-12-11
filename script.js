// Terminal typing effect
const statusLines = [
  "[OK] Applied Statistics modeling engine loaded...",
  "[OK] Google AI workflows initialized...",
  "[OK] Defensive security protocols active..."
];

const typingEl = document.getElementById("typing-text");
let lineIndex = 0;
let charIndex = 0;

function typeStatus() {
  if (!typingEl) return;
  const currentLine = statusLines[lineIndex];

  if (charIndex < currentLine.length) {
    typingEl.textContent += currentLine.charAt(charIndex);
    charIndex++;
    setTimeout(typeStatus, 35);
  } else {
    setTimeout(() => {
      typingEl.textContent = "";
      charIndex = 0;
      lineIndex = (lineIndex + 1) % statusLines.length;
      typeStatus();
    }, 2200);
  }
}

typeStatus();

// Project category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-grid .card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    projectCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      if (filter === "all" || category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});