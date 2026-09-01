document.addEventListener("DOMContentLoaded", () => {
  const unableBtn = document.getElementById("unable-btn");
  const scanQrCodeBtn = document.getElementById("scan-qr-code-btn");
  const stepTwoQrCode = document.getElementById("step-two-qrCode");
  const stepTwoCode = document.getElementById("step-two-code");

  const showElement = (element) => {
    element.classList.add("show-element");
    element.classList.remove("hide-element");
  };

  const hideElement = (element) => {
    element.classList.add("hide-element");
    element.classList.remove("show-element");
  };

  unableBtn.addEventListener("click", () => {
    hideElement(stepTwoQrCode);
    showElement(stepTwoCode);
  });

  scanQrCodeBtn.addEventListener("click", () => {
    hideElement(stepTwoCode);
    showElement(stepTwoQrCode);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const copyIcon = document.getElementById("copy-icon");
  const secretCode = document.querySelector(".totpSecret-code");

  const copyIconSvg = `
  <svg class='pointer' width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.16282 12.4364H0.799183V0.799988H12.4355V5.16362" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M5.16246 5.16364H16.7988V16.8H5.16246V5.16364Z" stroke="#505455" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  `;

  const copiedCheckMark = `
  <svg width="18" height="13" viewBox="0 0 18 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.800781 7.38625L5.50765 12.0931L16.8008 0.799988" stroke="#00AB44" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  `;

  copyIcon.innerHTML = copyIconSvg;

  copyIcon.addEventListener("click", async () => {
    const textToCopy = secretCode.textContent.trim();

    try {
      await navigator.clipboard.writeText(textToCopy);

      copyIcon.innerHTML = copiedCheckMark;

      setTimeout(() => {
        copyIcon.innerHTML = copyIconSvg;
      }, 3000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("kc-totp-settings-form");
  const erroMsg = document.getElementById("input-error-msg");
  const confirmBtn = document.getElementById("confirm-btn");
  const totpInput = document.getElementById("totp");

  const updateButtonState = () => {
    const value = totpInput.value.trim();

    // Enable only when exactly 6 digits are entered
    confirmBtn.disabled = !/^\d{6}$/.test(value);
  };

  // Check whenever the user types
  totpInput.addEventListener("input", () => {
    // Remove anything that isn't a digit
    totpInput.value = totpInput.value.replace(/\D/g, "").slice(0, 6);

    updateButtonState();

    // Clear error while typing
    erroMsg.textContent = "";
    totpInput.classList.remove("input-error");
  });

  // Initial state
  updateButtonState();

  form.addEventListener("submit", (e) => {
    erroMsg.textContent = "";
    totpInput.classList.remove("input-error");

    const value = totpInput.value.trim();

    if (!value) {
      e.preventDefault();
      erroMsg.textContent = "This field cannot be empty";
      totpInput.classList.add("input-error");
    } else if (!/^\d{6}$/.test(value)) {
      e.preventDefault();
      erroMsg.textContent = "The code must contain exactly 6 digits";
      totpInput.classList.add("input-error");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const totpCode = document.getElementById("totp-code");

  if (!totpCode) {
    return;
  }

  const code = totpCode.textContent.trim().toUpperCase();

  const groups = code.match(/.{1,4}/g);

  totpCode.textContent = groups.join(" ");
});
