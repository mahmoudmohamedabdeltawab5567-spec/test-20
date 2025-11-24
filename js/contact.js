// ========== INPUTS ==========
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const phoneInput = document.getElementById("phoneInput");
const ageInput = document.getElementById("ageInput");
const passwordInput = document.getElementById("passwordInput");
const repasswordInput = document.getElementById("repasswordInput");
const submitBtn = document.getElementById("submitBtn");

// ========== SHOW ERRORS ==========
function showError(input, message) {
  let error = input.nextElementSibling;

  if (!error || !error.classList.contains("error-msg")) {
    error = document.createElement("div");
    error.className = "error-msg text-danger mt-1";
    input.after(error);
  }

  error.innerText = message;
}

function clearError(input) {
  let error = input.nextElementSibling;
  if (error && error.classList.contains("error-msg")) {
    error.innerText = "";
  }
}

// ========== VALIDATIONS ==========
function validateName() {
  if (nameInput.value.trim().length < 3) {
    showError(nameInput, "Name must be at least 3 characters");
    return false;
  }
  clearError(nameInput);
  return true;
}

function validateEmail() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(emailInput.value.trim())) {
    showError(emailInput, "Invalid Email");
    return false;
  }
  clearError(emailInput);
  return true;
}

function validatePhone() {
  const phoneRegex = /^[0-9]{10,15}$/;

  if (!phoneRegex.test(phoneInput.value.trim())) {
    showError(phoneInput, "Phone must be 10–15 digits");
    return false;
  }
  clearError(phoneInput);
  return true;
}

function validateAge() {
  const age = Number(ageInput.value);

  if (age < 10 || age > 100) {
    showError(ageInput, "Age must be between 10 and 100");
    return false;
  }
  clearError(ageInput);
  return true;
}

function validatePassword() {
  if (!/^.{4,}$/.test(passwordInput.value)) {
    showError(passwordInput, "Password must be at least 4 characters");
    return false;
  }
  clearError(passwordInput);
  return true;
}

function validateRepassword() {
  if (passwordInput.value !== repasswordInput.value) {
    showError(repasswordInput, "Passwords do not match");
    return false;
  }
  clearError(repasswordInput);
  return true;
}

// ========== CHECK ALL ==========
function validateAll() {
  return (
    validateName() &&
    validateEmail() &&
    validatePhone() &&
    validateAge() &&
    validatePassword() &&
    validateRepassword()
  );
}

// ========== ENABLE BUTTON ==========
document.querySelectorAll("input").forEach((input) => {
  input.addEventListener("keyup", () => {
    submitBtn.disabled = !validateAll();
  });
});

// ========== SUBMIT ==========
submitBtn.addEventListener("click", () => {
  if (validateAll()) {
    Swal.fire({
  title: "Good job!",
  text: "You clicked the button!",
  icon: "success"
});
  }
});
