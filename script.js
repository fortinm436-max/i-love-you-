
function goTo(number) {

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById("page" + number)
    .classList.add("active");

  if (number === 2) {
    createParticles("❤️", 20);
  }

  if (number === 3) {
    createParticles("❄️", 45);
  }

  if (number === 4) {
    createParticles("💗", 90);
    createParticles("❤️", 60);
  }
}

function createParticles(symbol, amount) {

  for (let i = 0; i < amount; i++) {

    let particle = document.createElement("div");

    particle.className = "particle";
    particle.textContent = symbol;

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.fontSize =
      (12 + Math.random() * 28) + "px";

    particle.style.animationDuration =
      (4 + Math.random() * 6) + "s";

    particle.style.animationDelay =
      Math.random() * 3 + "s";

    document.body.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 11000);
  }
}

// Initial magical snow
createParticles("❄️", 35);
