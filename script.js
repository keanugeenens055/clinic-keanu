// Add the clinic estimate and the honest form response here.
// Read the labelled controls, calculate the total, then show it.

const PRICES = { check: 10, full: 45 };
const REPAIR_PRICE = 5;
 
const form = document.querySelector('#booking-form');
const service = document.querySelector('#service');
const repairs = document.querySelector('#repairs');
const estimate = document.querySelector('#estimate');
const message = document.querySelector('#message');

 
function updateEstimate() {
  const count = Number(repairs.value);
  if (repairs.value.trim() === '' || !Number.isInteger(count) || count < 0) {
    estimate.textContent = 'Enter a whole number of small repairs, 0 or more.';
    estimate.classList.add('error');
    return;
  }
  estimate.classList.remove('error');
  const total = PRICES[service.value] + count * REPAIR_PRICE;
  estimate.textContent = `Estimated price: EUR ${total}`;
}
 
service.addEventListener('change', updateEstimate);
repairs.addEventListener('input', updateEstimate);
repairs.addEventListener('change', updateEstimate);
 
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  const who = name === '' ? '' : `, ${name}`;
  message.textContent =
    `Thanks${who}. Nothing was sent and nothing was booked: this page is a demo and has no server.`;
});
 
updateEstimate();