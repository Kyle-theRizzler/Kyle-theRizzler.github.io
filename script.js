const buttonsBox = document.getElementById("buttons");
const noBtn = document.getElementById("noBtn");

// helper
function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function moveNoButton() {
  const boxRect = buttonsBox.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  // max x/y so the button stays fully inside the box
  const maxX = boxRect.width - btnRect.width;
  const maxY = boxRect.height - btnRect.height;

  const x = rand(0, Math.max(0, Math.floor(maxX)));
  const y = rand(0, Math.max(0, Math.floor(maxY)));

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.right = "auto";
  noBtn.style.bottom = "auto";
}

// move when hovered
noBtn.addEventListener("mouseenter", moveNoButton);

// optional: also dodge on touch (mobile)
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButton();
}, { passive: false });
document.getElementById("yesBtn").addEventListener("click", () => {
  window.location.href = "yes.html";
});
