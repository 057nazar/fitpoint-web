const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#hlavna-navigacia");

if (menuButton instanceof HTMLButtonElement && navigation instanceof HTMLElement) {
  document.documentElement.classList.add("js");

  const closeNavigation = () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeNavigation();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeNavigation();
      menuButton.focus();
    }
  });
}

const contactForm = document.querySelector("#kontaktny-formular");

if (contactForm instanceof HTMLFormElement) {
  const successMessage = document.querySelector("#formular-potvrdenie");
  const fields = [
    {
      input: contactForm.elements.namedItem("meno"),
      error: document.querySelector("#meno-chyba"),
      emptyMessage: "Zadajte svoje meno.",
    },
    {
      input: contactForm.elements.namedItem("email"),
      error: document.querySelector("#email-chyba"),
      emptyMessage: "Zadajte svoj e-mail.",
      invalidMessage: "Zadajte platnú e-mailovú adresu.",
    },
    {
      input: contactForm.elements.namedItem("predmet"),
      error: document.querySelector("#predmet-chyba"),
      emptyMessage: "Zadajte predmet správy.",
    },
    {
      input: contactForm.elements.namedItem("sprava"),
      error: document.querySelector("#sprava-chyba"),
      emptyMessage: "Napíšte svoju správu.",
    },
  ];

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setFieldError = (field, message) => {
    if (!(field.input instanceof HTMLInputElement) &&
        !(field.input instanceof HTMLTextAreaElement)) {
      return;
    }

    field.input.setAttribute("aria-invalid", message ? "true" : "false");
    if (field.error instanceof HTMLElement) {
      field.error.textContent = message;
    }
  };

  const validateField = (field) => {
    if (!(field.input instanceof HTMLInputElement) &&
        !(field.input instanceof HTMLTextAreaElement)) {
      return false;
    }

    const value = field.input.value.trim();
    if (!value) {
      setFieldError(field, field.emptyMessage);
      return false;
    }

    if (field.input.type === "email" && !emailPattern.test(value)) {
      setFieldError(field, field.invalidMessage);
      return false;
    }

    setFieldError(field, "");
    return true;
  };

  fields.forEach((field) => {
    if (field.input instanceof HTMLInputElement ||
        field.input instanceof HTMLTextAreaElement) {
      field.input.addEventListener("input", () => {
        if (field.input.getAttribute("aria-invalid") === "true") {
          validateField(field);
        }
        if (successMessage instanceof HTMLElement) {
          successMessage.hidden = true;
        }
      });
    }
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (successMessage instanceof HTMLElement) {
      successMessage.hidden = true;
    }

    let firstInvalidField = null;
    fields.forEach((field) => {
      if (!validateField(field) && firstInvalidField === null) {
        firstInvalidField = field.input;
      }
    });

    if (firstInvalidField instanceof HTMLInputElement ||
        firstInvalidField instanceof HTMLTextAreaElement) {
      firstInvalidField.focus();
      return;
    }

    if (successMessage instanceof HTMLElement) {
      successMessage.hidden = false;
    }
  });
}
