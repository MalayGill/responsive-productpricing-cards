const buttons = {
  monthly: document.getElementById("monthly"),
  yearly: document.getElementById("yearly")
};

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

function setPeriod(period) {
  prices.forEach((priceEl) => {
    priceEl.textContent = priceEl.dataset[period];
  });

  units.forEach((unitEl) => {
    unitEl.textContent = period === "monthly" ? "per month" : "per year";
  });

  Object.keys(buttons).forEach((key) => {
    const isSelected = key === period;
    buttons[key].setAttribute("aria-pressed", String(isSelected));
    buttons[key].classList.toggle("active", isSelected);
  });
}

buttons.monthly.addEventListener("click", () => setPeriod("monthly"));
buttons.yearly.addEventListener("click", () => setPeriod("yearly"));


setPeriod("monthly");