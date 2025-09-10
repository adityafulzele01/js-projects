const billForm = document.getElementById("billForm");
const billTableBody = document.querySelector("#billTable tbody");
const totalAmountEl = document.getElementById("totalAmount");
const splitInput = document.getElementById("split");
const splitAmountEl = document.getElementById("splitAmount");

let totalAmount = 0;

billForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const medicine = document.getElementById("medicine").value;
  const price = parseFloat(document.getElementById("price").value);
  const quantity = parseInt(document.getElementById("quantity").value);

  if (!medicine || price <= 0 || quantity <= 0) {
    alert("Please enter valid inputs");
    return;
  }

  const total = price * quantity;
  totalAmount += total;

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${medicine}</td>
    <td>₹${price}</td>
    <td>${quantity}</td>
    <td>₹${total}</td>
  `;
  billTableBody.appendChild(row);

  totalAmountEl.textContent = totalAmount.toFixed(2);

  updateSplit();

  billForm.reset();
});

splitInput.addEventListener("input", updateSplit);

function updateSplit() {
  let splitBy = parseInt(splitInput.value);
  if (splitBy < 1) splitBy = 1;
  const perPerson = totalAmount / splitBy;
  splitAmountEl.textContent = perPerson.toFixed(2);
}