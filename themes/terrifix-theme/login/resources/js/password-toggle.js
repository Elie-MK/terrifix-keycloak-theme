document.addEventListener("DOMContentLoaded", () => {
  const passwordInput = document.getElementById("password");
  const toggleButton = document.getElementById("togglePassword");

  if (!passwordInput || !toggleButton) {
    return;
  }

  toggleButton.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    toggleButton.innerHTML = isPassword
      ? `
<svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.79688 0.799988C3.08259 0.799988 0.796875 5.94284 0.796875 5.94284C0.796875 5.94284 3.08259 11.0857 8.79688 11.0857C14.5112 11.0857 16.7969 5.94284 16.7969 5.94284C16.7969 5.94284 14.5112 0.799988 8.79688 0.799988Z" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.79464 8.80004C10.3726 8.80004 11.6518 7.52085 11.6518 5.9429C11.6518 4.36494 10.3726 3.08575 8.79464 3.08575C7.21669 3.08575 5.9375 4.36494 5.9375 5.9429C5.9375 7.52085 7.21669 8.80004 8.79464 8.80004Z" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  `
      : `
    <svg width="18" height="15" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.08594 0.799988L14.5149 13.3718" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M10.7172 9.20033C10.1565 9.71013 9.41615 9.97629 8.65915 9.94026C7.90214 9.90422 7.19046 9.56894 6.68066 9.00818C6.17086 8.44742 5.9047 7.70711 5.94074 6.95011C5.97677 6.1931 6.31205 5.48142 6.87281 4.97162" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9.33594 4.27936C9.94339 4.39568 10.4967 4.70597 10.9127 5.16362C11.3288 5.62126 11.5851 6.20155 11.6432 6.8173" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14.5556 10.0218C16.1128 8.62745 16.7978 7.08597 16.7978 7.08597C16.7978 7.08597 14.512 1.94294 8.7975 1.94294C8.30265 1.94226 7.80857 1.9824 7.32031 2.06294" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M4.93987 2.8429C2.02763 4.31723 0.796875 7.0859 0.796875 7.0859C0.796875 7.0859 3.08267 12.2289 8.79714 12.2289C10.1361 12.2394 11.4584 11.9309 12.6544 11.3289" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

    toggleButton.setAttribute(
      "aria-label",
      isPassword ? "Hide password" : "Show password",
    );
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const passwordNew = document.getElementById("password-new");
  const passwordConfirm = document.getElementById("password-confirm");
  const togglePasswordPasswordNew = document.getElementById(
    "togglePasswordPasswordNew",
  );

  const togglePasswordPasswordConfirm = document.getElementById(
    "togglePasswordPasswordConfirm",
  );

  if (!passwordNew || !passwordConfirm) {
    return;
  }

  togglePasswordPasswordNew.addEventListener("click", () => {
    const isPassword = passwordNew.type === "password";

    passwordNew.type = isPassword ? "text" : "password";

    togglePasswordPasswordNew.innerHTML = isPassword
      ? `
<svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.79688 0.799988C3.08259 0.799988 0.796875 5.94284 0.796875 5.94284C0.796875 5.94284 3.08259 11.0857 8.79688 11.0857C14.5112 11.0857 16.7969 5.94284 16.7969 5.94284C16.7969 5.94284 14.5112 0.799988 8.79688 0.799988Z" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.79464 8.80004C10.3726 8.80004 11.6518 7.52085 11.6518 5.9429C11.6518 4.36494 10.3726 3.08575 8.79464 3.08575C7.21669 3.08575 5.9375 4.36494 5.9375 5.9429C5.9375 7.52085 7.21669 8.80004 8.79464 8.80004Z" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  `
      : `
    <svg width="18" height="15" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.08594 0.799988L14.5149 13.3718" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M10.7172 9.20033C10.1565 9.71013 9.41615 9.97629 8.65915 9.94026C7.90214 9.90422 7.19046 9.56894 6.68066 9.00818C6.17086 8.44742 5.9047 7.70711 5.94074 6.95011C5.97677 6.1931 6.31205 5.48142 6.87281 4.97162" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9.33594 4.27936C9.94339 4.39568 10.4967 4.70597 10.9127 5.16362C11.3288 5.62126 11.5851 6.20155 11.6432 6.8173" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14.5556 10.0218C16.1128 8.62745 16.7978 7.08597 16.7978 7.08597C16.7978 7.08597 14.512 1.94294 8.7975 1.94294C8.30265 1.94226 7.80857 1.9824 7.32031 2.06294" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M4.93987 2.8429C2.02763 4.31723 0.796875 7.0859 0.796875 7.0859C0.796875 7.0859 3.08267 12.2289 8.79714 12.2289C10.1361 12.2394 11.4584 11.9309 12.6544 11.3289" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

    togglePasswordPasswordNew.setAttribute(
      "aria-label",
      isPassword ? "Hide password" : "Show password",
    );
  });

  togglePasswordPasswordConfirm.addEventListener("click", () => {
    const isPassword = passwordConfirm.type === "password";

    passwordConfirm.type = isPassword ? "text" : "password";

    togglePasswordPasswordConfirm.innerHTML = isPassword
      ? `
<svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.79688 0.799988C3.08259 0.799988 0.796875 5.94284 0.796875 5.94284C0.796875 5.94284 3.08259 11.0857 8.79688 11.0857C14.5112 11.0857 16.7969 5.94284 16.7969 5.94284C16.7969 5.94284 14.5112 0.799988 8.79688 0.799988Z" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.79464 8.80004C10.3726 8.80004 11.6518 7.52085 11.6518 5.9429C11.6518 4.36494 10.3726 3.08575 8.79464 3.08575C7.21669 3.08575 5.9375 4.36494 5.9375 5.9429C5.9375 7.52085 7.21669 8.80004 8.79464 8.80004Z" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  `
      : `
    <svg width="18" height="15" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.08594 0.799988L14.5149 13.3718" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M10.7172 9.20033C10.1565 9.71013 9.41615 9.97629 8.65915 9.94026C7.90214 9.90422 7.19046 9.56894 6.68066 9.00818C6.17086 8.44742 5.9047 7.70711 5.94074 6.95011C5.97677 6.1931 6.31205 5.48142 6.87281 4.97162" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9.33594 4.27936C9.94339 4.39568 10.4967 4.70597 10.9127 5.16362C11.3288 5.62126 11.5851 6.20155 11.6432 6.8173" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14.5556 10.0218C16.1128 8.62745 16.7978 7.08597 16.7978 7.08597C16.7978 7.08597 14.512 1.94294 8.7975 1.94294C8.30265 1.94226 7.80857 1.9824 7.32031 2.06294" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M4.93987 2.8429C2.02763 4.31723 0.796875 7.0859 0.796875 7.0859C0.796875 7.0859 3.08267 12.2289 8.79714 12.2289C10.1361 12.2394 11.4584 11.9309 12.6544 11.3289" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

    togglePasswordPasswordConfirm.setAttribute(
      "aria-label",
      isPassword ? "Hide password" : "Show password",
    );
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const passwordNew = document.getElementById("password-new");
  const passwordConfirm = document.getElementById("password-confirm");

  const togglePasswordPasswordNew = document.getElementById(
    "togglePasswordPasswordNew",
  );
  const togglePasswordPasswordConfirm = document.getElementById(
    "togglePasswordPasswordConfirm",
  );

  if (
    !passwordNew ||
    !passwordConfirm ||
    !togglePasswordPasswordNew ||
    !togglePasswordPasswordConfirm
  ) {
    return;
  }

  const updateToggleVisibility = (input, toggle) => {
    const hasValue = input.value.length > 0;

    toggle.classList.toggle("hidden", !hasValue);
    toggle.classList.toggle("visible", hasValue);
  };

  // Initial state
  updateToggleVisibility(passwordNew, togglePasswordPasswordNew);
  updateToggleVisibility(passwordConfirm, togglePasswordPasswordConfirm);

  // New password
  passwordNew.addEventListener("input", () => {
    updateToggleVisibility(passwordNew, togglePasswordPasswordNew);
  });

  // Confirm password
  passwordConfirm.addEventListener("input", () => {
    updateToggleVisibility(passwordConfirm, togglePasswordPasswordConfirm);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const toggleButton = document.getElementById("togglePassword");
  const password = document.getElementById("password");

  if (!toggleButton || !password) return;

  toggleButton.classList.add("hidden");

  password.addEventListener("input", () => {
    if (password.value.trim().length > 0) {
      toggleButton.classList.remove("hidden");
      toggleButton.classList.add("visible");
    } else {
      toggleButton.classList.remove("visible");
      toggleButton.classList.add("hidden");
    }
  });
});
