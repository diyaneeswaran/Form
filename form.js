const yard = document.getElementById('yard');
const refNumber = document.getElementById('refNumber');
const bookingDate = document.getElementById('bookingDate');
const validityDate = document.getElementById('validityDate');
const arrivalDate = document.getElementById('arrivalDate');
const departureDate = document.getElementById('departureDate');
const status = document.getElementById('status');
const contractFields = document.getElementById('contractFields');

// Show current date in arrival date
const today = new Date();
arrivalDate.value = today.toLocaleDateString('en-GB');

// Yard condition
yard.addEventListener('change', () => {
  if (yard.value === "HK") {
    refNumber.readOnly = true;
    refNumber.value = randomRef();
  } else {
    refNumber.readOnly = false;
    refNumber.value = "";
  }
});

// Status condition
status.addEventListener('change', () => {
  if (status.value === "Expired") {
    contractFields.classList.add('hidden');
  } else {
    contractFields.classList.remove('hidden');
  }
});

// Form validation
document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Reference validation
  const refPattern = /^[A-Za-z]{4}[0-9]{6}$/;
  if (!refPattern.test(refNumber.value)) {
    return alert("Reference Number must be 4 letters + 6 digits.");
  }

  // Validity date check
  const booking = new Date(bookingDate.value);
  const validity = new Date(validityDate.value);
  const now = new Date();

  if (validity < booking || validity > now) {
    return alert("Validity date must be between booking date and today.");
  }

  // Departure date check
  const departure = new Date(departureDate.value);
  if (departure <= now) {
    return alert("Departure date must be in the future.");
  }

  alert("Form saved successfully!");
});

// Generate random ref number (4 letters + 6 digits)
function randomRef() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const digits = "0123456789";
  let text = "";
  for (let i = 0; i < 4; i++) text += letters.charAt(Math.floor(Math.random() * letters.length));
  for (let i = 0; i < 6; i++) text += digits.charAt(Math.floor(Math.random() * digits.length));
  return text;
}
