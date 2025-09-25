function ratePassword() {
  const passwordInput = document.getElementById("password");
  const resultDiv = document.getElementById("result");

  const password = passwordInput.value;
  let score = 0;

  // Criteria for scoring
  if (password.length >= 8) score += 2;
  if (/[A-Z]/.test(password)) score += 2;
  if (/[a-z]/.test(password)) score += 2;
  if (/[0-9]/.test(password)) score += 2;
  if (/[^A-Za-z0-9]/.test(password)) score += 2;

  // Display result
  resultDiv.innerText = `Password Strength: ${score}/10`;
}

document.addEventListener("DOMContentLoaded", function() {
  const rateBtn = document.getElementById("rateBtn");
  if (rateBtn) {
    rateBtn.addEventListener("click", ratePassword);
  }

  // Password show/hide toggle
  const passwordInput = document.getElementById("password");
  const togglePassword = document.getElementById("togglePassword");
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener("click", function() {
      if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "🙈";
      } else {
        passwordInput.type = "password";
        togglePassword.textContent = "👁️";
      }
    });
  }
});
