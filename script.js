const copyButton = document.querySelector("[data-copy-password]");
const copyStatus = document.querySelector("[data-copy-status]");

async function copyPassword() {
  const password = copyButton.dataset.copyPassword;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(password);
    } else {
      const field = document.createElement("textarea");
      field.value = password;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Copy command was unavailable");
    }

    copyStatus.textContent = "Password copied.";
    copyButton.textContent = "Copied";
  } catch {
    copyStatus.textContent = "Copy failed. Select the password manually.";
    copyButton.textContent = "Try again";
  }

  window.setTimeout(() => {
    copyButton.textContent = "Copy";
  }, 1800);
}

if (copyButton && copyStatus) copyButton.addEventListener("click", copyPassword);

document.querySelectorAll("[data-image]").forEach((image) => {
  const shell = image.closest(".media-shell");
  const showError = () => shell?.classList.add("is-error");
  image.addEventListener("error", showError);
  if (image.complete && image.naturalWidth === 0) showError();
});

const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());
