// ================== VARIABLES ==================
let points = Number(localStorage.getItem("points")) || 0;
let pointsPerClick = Number(localStorage.getItem("pointsPerClick")) || 1;
let popcatCoins = Number(localStorage.getItem("popcatCoins")) || 0;
let rebirths = Number(localStorage.getItem("rebirths")) || 0;
let rebirthMultiplier = Number(localStorage.getItem("rebirthMultiplier")) || 1;
let rebirthCost = Number(localStorage.getItem("rebirthCost")) || 250_000;
let upgradeCost = Number(localStorage.getItem("upgradeCost")) || 10;

// Anti-cheat
let clickCount = 0;
let lastSecond = Date.now();
let cheatingDetected = false;

// ================== ELEMENTS ==================
const pointsDisplay = document.getElementById("points");
const coinsDisplay = document.getElementById("coins");
const multiplierDisplay = document.getElementById("multiplier");

const upgradeButton = document.getElementById("upgradeButton");
const sellAllButton = document.getElementById("sellAllButton");
const rebirthButton = document.getElementById("rebirthButton");
const popcat = document.getElementById("popcat");

const closedImg = "https://i.pinimg.com/236x/82/08/1c/82081c806846779d0e1e1f32f135efe7.jpg";
const openImg = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP8ZYin291CmWKfnR7c4Z99JBq4MX-KrsG9g&s";

// ================== NUMBER FORMATTING ==================
function formatNumber(n) {
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1) + "B";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n;
}

// ================== DISPLAY ==================
function updateDisplay() {
  pointsDisplay.textContent = formatNumber(points);
  coinsDisplay.textContent = formatNumber(popcatCoins);
  multiplierDisplay.textContent = rebirthMultiplier + "x";
}

// ================== POPCAT CLICK ==================
popcat.addEventListener("click", () => {
  if (cheatingDetected) return;

  clickCount++;
  checkClicksPerSecond();

  points += pointsPerClick * rebirthMultiplier;
  localStorage.setItem("points", points);
  updateDisplay();

  popcat.src = openImg;
  setTimeout(() => popcat.src = closedImg, 120);
});

// Mobile touch support
popcat.addEventListener("touchstart", (e) => {
  e.preventDefault();
  popcat.click();
});

// ================== UPGRADES ==================
upgradeButton.addEventListener("click", () => {
  if (popcatCoins >= upgradeCost) {
    popcatCoins -= upgradeCost;
    pointsPerClick++;
    upgradeCost = Math.floor(upgradeCost * 1.5);

    localStorage.setItem("popcatCoins", popcatCoins);
    localStorage.setItem("pointsPerClick", pointsPerClick);
    localStorage.setItem("upgradeCost", upgradeCost);

    upgradeButton.textContent = `Upgrade (${formatNumber(upgradeCost)})`;
    updateDisplay();
  } else {
    alert("Not enough coins to upgrade!");
  }
});

// ================== SELL ALL ==================
sellAllButton.addEventListener("click", () => {
  if (points < 1) {
    alert("Not enough points to sell!");
    return;
  }

  const coinsGained = Math.floor(points / 10);
  popcatCoins += coinsGained;

  points = 0;

  localStorage.setItem("points", points);
  localStorage.setItem("popcatCoins", popcatCoins);
  updateDisplay();
});

// ================== REBIRTH ==================
rebirthButton.addEventListener("click", () => {
  if (points < rebirthCost) {
    alert(`You need ${formatNumber(rebirthCost)} points to rebirth!`);
    return;
  }

  // Reset points and upgrades
  points = 0;
  pointsPerClick = 1;
  upgradeCost = 10;

  // Increase rebirth count and multiplier
  rebirths++;
  rebirthMultiplier++;

  // Increase rebirth cost for next rebirth
  rebirthCost = Math.floor(rebirthCost * 3);

  // Save everything
  localStorage.setItem("points", points);
  localStorage.setItem("pointsPerClick", pointsPerClick);
  localStorage.setItem("rebirths", rebirths);
  localStorage.setItem("rebirthMultiplier", rebirthMultiplier);
  localStorage.setItem("rebirthCost", rebirthCost);
  localStorage.setItem("upgradeCost", upgradeCost);

  // Update button texts
  rebirthButton.textContent = `Rebirth (${formatNumber(rebirthCost)})`;
  upgradeButton.textContent = `Upgrade (${formatNumber(upgradeCost)})`;

  updateDisplay();
});

// ================== ANTI-CHEAT ==================
function checkClicksPerSecond() {
  const now = Date.now();
  if (now - lastSecond >= 1000) {
    if (clickCount > 13 && !cheatingDetected) {
      cheatingDetected = true;
    }
    clickCount = 0;
    lastSecond = now;
  }
}

// ================== SWAP BUTTONS ==================
const container = document.getElementById("buttonContainer");
if (container) {
  container.insertBefore(sellAllButton, upgradeButton);
}

// ================== INITIALIZE ==================
upgradeButton.textContent = `Upgrade (${formatNumber(upgradeCost)})`;
rebirthButton.textContent = `Rebirth (${formatNumber(rebirthCost)})`;
updateDisplay();
