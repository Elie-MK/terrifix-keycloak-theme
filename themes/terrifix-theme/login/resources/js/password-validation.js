document.addEventListener("DOMContentLoaded", () => {
  const crossIcon = `
  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
    <path d="M2 7.2L8.5 0.7" stroke="#8D9598" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M8.5 7.2L2 0.7" stroke="#8D9598" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`;

  const checkIcon = `
  <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
    <path d="M0.7 4.6L3.49 7.4L10.2 0.7" stroke="#00AB44" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`;

  const passwordInput = document.getElementById("password-new");
  const confirmPasswordInput = document.getElementById("password-confirm");

  const confirmWrapper = document.querySelector(".confirm-password");

  const confirmIcon = document.getElementById("togglePasswordPasswordConfirm");

  const errorText = document.getElementById("password-match-error");

  const loginBtn = document.getElementById("login-btn");

  const requirementsContainer = document.getElementById(
    "password-requirements-container",
  );

  const strengthContainer = document.getElementById(
    "password-strength-container",
  );

  const strengthText = document.getElementById("password-strength");

  const weakBar = document.getElementById("weak");
  const mediumBar = document.getElementById("medium");
  const strongBar = document.getElementById("strong");

  const requirements = {
    length: document.getElementById("req-length"),

    letter: document.getElementById("req-letter"),

    number: document.getElementById("req-number"),

    special: document.getElementById("req-special"),
  };

  const validationState = {
    length: false,

    letter: false,

    number: false,

    special: false,
  };

  function updateRequirement(element, key, isValid) {
    validationState[key] = isValid;

    const icon = element.querySelector(".icon");

    if (isValid) {
      element.classList.add("valid");

      element.classList.remove("invalid");

      icon.innerHTML = checkIcon;
    } else {
      element.classList.add("invalid");

      element.classList.remove("valid");

      icon.innerHTML = crossIcon;
    }
  }

  function validatePassword(password) {
    updateRequirement(
      requirements.length,
      "length",
      password.length >= 8 && password.length <= 64,
    );

    updateRequirement(requirements.letter, "letter", /[a-zA-Z]/.test(password));

    updateRequirement(requirements.number, "number", /\d/.test(password));

    updateRequirement(
      requirements.special,
      "special",
      /[^a-zA-Z0-9]/.test(password),
    );
  }

  function checkPasswordMatch() {
    if (!confirmPasswordInput.value) {
      confirmWrapper.classList.remove("input-error", "input-success");

      errorText.style.display = "none";

      resetConfirmIcon();

      return false;
    }

    if (passwordInput.value === confirmPasswordInput.value) {
      confirmWrapper.classList.add("input-success");

      confirmWrapper.classList.remove("input-error");

      errorText.style.display = "none";

      return true;
    } else {
      confirmWrapper.classList.add("input-error");

      confirmWrapper.classList.remove("input-success");

      errorText.style.display = "block";

      return false;
    }
  }

  function resetConfirmIcon() {
    confirmIcon.querySelectorAll("path").forEach((path) => {
      path.setAttribute("stroke", "#505455");
    });
  }

  function updateButton() {
    const requirementsValid = Object.values(validationState).every(Boolean);

    const passwordsMatch = checkPasswordMatch();

    loginBtn.disabled = !(requirementsValid && passwordsMatch);
  }

  function resetStrength() {
    weakBar.classList.remove("active");
    mediumBar.classList.remove("active");
    strongBar.classList.remove("active");

    weakBar.style.removeProperty("--strength-color");
    mediumBar.style.removeProperty("--strength-color");
    strongBar.style.removeProperty("--strength-color");
  }

  function setStrengthColor(color) {
    weakBar.style.setProperty("--strength-color", color);
    mediumBar.style.setProperty("--strength-color", color);
    strongBar.style.setProperty("--strength-color", color);
  }

  function updatePasswordStrength(password) {
    resetStrength();

    if (!password) {
      strengthText.textContent = "";
      return;
    }

    const result = zxcvbn(password);

    switch (result.score) {
      case 0:
      case 1:
        weakBar.classList.add("active");

        setStrengthColor("rgba(242, 7, 77, 1)");

        strengthText.textContent = "Weak";
        strengthText.style.color = "rgba(242, 7, 77, 1)";

        break;

      case 2:
        weakBar.classList.add("active");
        mediumBar.classList.add("active");

        setStrengthColor("rgba(228, 213, 72, 1)");

        strengthText.textContent = "Medium";
        strengthText.style.color = "rgba(228, 213, 72, 1)";

        break;

      case 3:
      case 4:
        weakBar.classList.add("active");
        mediumBar.classList.add("active");
        strongBar.classList.add("active");

        setStrengthColor("rgba(0, 171, 68, 1)");

        strengthText.textContent = "Strong";
        strengthText.style.color = "rgba(0, 171, 68, 1)";

        break;
    }
  }

  passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;

    validatePassword(password);

    const requirementsValid = Object.values(validationState).every(Boolean);

    if (password.length > 0 && !requirementsValid) {
      requirementsContainer.style.display = "block";

      strengthContainer.style.display = "none";
    } else {
      requirementsContainer.style.display = "none";
      strengthContainer.style.display = "none";
    }

    if (requirementsValid) {
      requirementsContainer.style.display = "none";

      strengthContainer.style.display = "block";

      updatePasswordStrength(password);
    }

    updateButton();
  });

  confirmPasswordInput.addEventListener("input", () => {
    checkPasswordMatch();

    updateButton();
  });

  // Initial state

  loginBtn.disabled = true;

  strengthContainer.style.display = "none";
});
