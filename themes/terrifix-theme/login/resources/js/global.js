document.addEventListener("DOMContentLoaded", () => {
  const password = document.getElementById("password-new");
  const confirmPassword = document.getElementById("password-confirm");
  const confirmWrapper = document.querySelector(".confirm-password");
  const confirmIcon = document.getElementById("togglePasswordPasswordConfirm");
  const errorText = document.getElementById("password-match-error");

  function checkPasswords() {
    if (!confirmPassword.value) {
      confirmWrapper.classList.remove("input-error", "input-success");

      confirmIcon.querySelectorAll("path").forEach((p) => {
        p.setAttribute("stroke", "#505455");
      });

      errorText.style.display = "none";
      return;
    }

    if (password.value === confirmPassword.value) {
      confirmWrapper.classList.add("input-success");
      confirmWrapper.classList.remove("input-error");

      errorText.style.display = "none";
    } else {
      confirmWrapper.classList.add("input-error");
      confirmWrapper.classList.remove("input-success");

      errorText.style.display = "block";
    }
  }

  password.addEventListener("input", checkPasswords);
  confirmPassword.addEventListener("input", checkPasswords);
});
