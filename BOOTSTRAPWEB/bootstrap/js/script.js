// script.js — custom JavaScript for Highline Motors

// Set current year in footer
document.addEventListener("DOMContentLoaded", function () {
  const y = new Date().getFullYear();
  document.querySelectorAll("#year, #year2").forEach((el) => (el.textContent = y));
});

// Login form logic
(function () {
  const form = document.getElementById("loginForm");
  if (!form) return; // Run only on login.html

  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const showPwd = document.getElementById("showPassword");

  // Show/hide password toggle
  showPwd.addEventListener("click", function (e) {
    e.preventDefault();
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      showPwd.textContent = "Hide";
    } else {
      passwordInput.type = "password";
      showPwd.textContent = "Show";
    }
  });

  // When form is submitted
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // Check if input matches your credentials
    if (email === "hjvlogs321@gmail.com" && password === "hassan@456") {
      // Save user session in localStorage
      localStorage.setItem("highlineUser", JSON.stringify({ email, logged: true }));

      alert("✅ Login successful! Welcome to Highline Motors.");
      window.location.href = "index.html"; // Redirect to homepage
    } else {
      alert("❌ Invalid email or password! Please try again.");
    }
  });
})();
