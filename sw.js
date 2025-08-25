function calculateTotal() {
  const serviceSelect = document.getElementById("service");
  const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
  let basePrice = parseFloat(selectedOption.dataset.price);

  const datetime = new Date(document.getElementById("datetime").value);
  const hours = datetime.getHours();

  // High frequency times: HF 5am-10am & 5pm-9pm
  let hfMultiplier = 1;
  const hfArrow = document.getElementById("hfArrow");
  if ((hours >= 5 && hours < 10) || (hours >= 17 && hours < 21)) {
    hfMultiplier = 1.25;
    hfArrow.style.display = "inline"; // arrow merah muncul
  } else {
    hfArrow.style.display = "none";   // sembunyi arrow
  }

  // Driver commission 15%
  const total = basePrice * hfMultiplier * 1.15;

  document.getElementById("total").innerText = `Total Price: RM ${total.toFixed(2)}`;
}
