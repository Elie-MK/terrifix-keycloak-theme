document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("kc-form-login");

  const username = document.getElementById("username-input");
  const password = document.getElementById("password");
  const passwordInput = document.getElementById("password-input");

  const usernameError = document.getElementById("username-error");
  const passwordError = document.getElementById("password-error");

  form.addEventListener("submit", (e) => {
    let valid = true;

    // reset messages
    usernameError.textContent = "";
    passwordError.textContent = "";

    // reset borders
    username.classList.remove("input-error");

    if (!username.value.trim()) {
      usernameError.textContent = "This field cannot be empty";
      username.classList.add("input-error");
      valid = false;
    }

    if (!password.value.trim()) {
      passwordError.textContent = "This field cannot be empty";
      passwordInput.classList.add("input-error");
      valid = false;
    }

    if (!valid) {
      e.preventDefault();
    }
  });

  username.addEventListener("input", () => {
    if (username.value.trim()) {
      username.classList.remove("input-error");
      usernameError.textContent = "";
    }
  });

  password.addEventListener("input", () => {
    if (password.value.trim()) {
      passwordInput.classList.remove("input-error");
      passwordError.textContent = "";
    }
  });

  const kcError = document.getElementById("kc-error-message");

  const navEntries = performance.getEntriesByType("navigation");
  const isReload = navEntries.length && navEntries[0].type === "reload";

  if (kcError && isReload) {
    kcError.style.display = "none";
  }
});
