const cards = document.querySelectorAll(".card");
const result = document.querySelector(".nbr_try");
const restartTry = document.querySelector(".try");
const restartGame = document.querySelector(".restart");

let score = 0;

const memoryCard = {
  firstElement: "",
  secondElement: "",
  checkedElement: 0,
};

function shuffleCards() {
  cards.forEach((card) => {
    const min = Math.ceil(0);
    const max = Math.floor(12);
    const randomPos = Math.floor(Math.random() * (max - min + 1) + min);
    card.style.order = randomPos;
  });
}
shuffleCards();

cards.forEach((card) => {
  card.addEventListener("click", handleClick);
});

function handleClick(e) {
  if (memoryCard.firstElement && memoryCard.secondElement) {
    return;
  }

  if (!e.target.getAttribute("lock")) {
    e.target.classList.toggle("visible");
    e.target.setAttribute("lock", true);
    if (!memoryCard.firstElement) {
      memoryCard.firstElement = e.target;
    } else if (!memoryCard.secondElement) {
      memoryCard.secondElement = e.target;
      checkCards();
    }
  }
}

function checkCards() {
  score++;
  result.textContent = score;
  if (
    memoryCard.firstElement.getAttribute("data-fruit") ===
    memoryCard.secondElement.getAttribute("data-fruit")
  ) {
    memoryCard.firstElement.classList.add("valide");
    memoryCard.secondElement.classList.add("valide");
    memoryCard.firstElement = "";
    memoryCard.secondElement = "";
    memoryCard.checkedElement++;
    if (memoryCard.checkedElement === 6) {
      restart();
    }
  } else {
    setTimeout(() => {
      memoryCard.firstElement.classList.remove("visible");
      memoryCard.secondElement.classList.remove("visible");
      memoryCard.firstElement.setAttribute("lock", "");
      memoryCard.secondElement.setAttribute("lock", "");
      memoryCard.firstElement = "";
      memoryCard.secondElement = "";
    }, 128 * 8);
  }
}

function restart() {
  setTimeout(() => {
    restartGame.classList.add("active");
    restartTry.textContent = score;
    document.addEventListener("keydown", () => {
      cards.forEach((card) => {
        card.classList.remove("visible");
        card.classList.remove("valide");
        card.setAttribute("lock", "");
        score = 0;
        result.textContent = score;
        memoryCard.checkedElement = 0;
        shuffleCards();
        restartGame.classList.remove("active");
      });
    });
  }, 400);
}
