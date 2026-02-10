const btnMasuk = document.getElementById("btnMasuk");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");

btnMasuk.addEventListener("click", () => {
  page1.classList.remove("active");
  page2.classList.add("active");
});
const cards = document.querySelectorAll('.photo-card');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => observer.observe(card));

function launchConfetti() {
  for (let i = 0; i < 25; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.background = ["#ff69b4", "#ffd1dc", "#fff"][Math.floor(Math.random()*3)];
    confetti.style.animationDuration = (3 + Math.random() * 2) + "s";

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 5000);
  }
}

/* panggil saat masuk halaman 2 */
btnMasuk.addEventListener("click", () => {
  page1.classList.remove("active");
  page2.classList.add("active");
  launchConfetti();
});
