const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container"); // fixed
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

// Helper to move the "No" button
function moveNoButton() {
  const containerRect = questionContainer.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = containerRect.width - btnRect.width - 20;  // padding
  const maxY = containerRect.height - btnRect.height - 20;

  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;

  // position relative to container
  noBtn.style.position = "absolute";
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
}

// Desktop hover
noBtn.addEventListener("mouseover", moveNoButton);

// Mobile touch
["touchstart", "pointerdown"].forEach((evt) => {
  noBtn.addEventListener(evt, (e) => {
    e.preventDefault(); // avoid click firing first
    moveNoButton();
  });
});

// Yes button functionality
yesBtn.addEventListener("click", () => {
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    gifResult.play();
  }, 3000);
});
