document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("form[data-form-success]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const password = form.querySelector('[name="password"]');
      const confirmPassword = form.querySelector('[name="confirmPassword"]');
      const status = form.querySelector(".form-status");

      const showStatus = (type, message) => {
        if (!status) return;
        status.className = `alert alert-${type} form-status`;
        status.textContent = message;
        status.classList.remove("d-none");
        status.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };

      if (password && confirmPassword && password.value !== confirmPassword.value) {
        showStatus("danger", "Passwords do not match. Please check and try again.");
        confirmPassword.focus();
        return;
      }

      showStatus("success", form.dataset.formSuccess || "Form submitted successfully.");
      form.reset();
    });
  });
});
