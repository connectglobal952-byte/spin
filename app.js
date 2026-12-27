(() => {
  const wheel = document.getElementById("wheel");
  const spinButtons = [
    document.getElementById("spinButton"),
    document.getElementById("spinNow")
  ];
  const prizeText = document.getElementById("winningPrize");
  const result = document.getElementById("result");
  const dismissButton = result.querySelector(".check");
  const resultTitle = result.querySelector("strong");

  const prizes = [
    { name: "500 $ !", angle: 0 },
    { name: "1 000 $ !", angle: -240 },
    { name: "2 000 $ !", angle: -300 }
  ];

  let rotations = 0;
  let spinning = false;

  function spin() {
    if (spinning) return;

    spinning = true;

    const prize = prizes[Math.floor(Math.random() * prizes.length)];
    rotations += 6;
    wheel.style.transform = `rotate(${rotations * 360 + prize.angle}deg)`;

    window.setTimeout(() => {
      prizeText.textContent = prize.name;
      const isCashPrize = prize.name.includes("$");

      if (isCashPrize) {
        dismissButton.textContent = "Réclamer";
        dismissButton.setAttribute("aria-label", "Réclamer le lot");
        dismissButton.classList.add("claim-button");
        resultTitle.textContent = "Félicitations !";
      } else {
        dismissButton.textContent = "✓";
        dismissButton.setAttribute("aria-label", "Fermer");
        dismissButton.classList.remove("claim-button");
        resultTitle.textContent = "Félicitations !";
      }

      dismissButton.dataset.cashPrize = isCashPrize ? "true" : "false";
      result.classList.remove("result-hidden");
      spinning = false;
    }, 4500);
  }

  spinButtons.forEach((button) => button.addEventListener("click", spin));

  dismissButton.addEventListener("click", () => {
    if (dismissButton.dataset.cashPrize === "true") {
      window.location.href = "trial.html";
      return;
    }
    result.classList.add("result-hidden");
  });
})();
