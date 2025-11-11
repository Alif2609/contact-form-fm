const inputFields = document.querySelectorAll("input, textarea");

const form = document.querySelector("form");

function validate(field) {
  const errorElement =
    field.type === "radio"
      ? field.closest(".radio-wrapper").querySelector(".error-message")
      : field.type === "checkbox"
      ? field.closest(".checkbox-wrapper").querySelector(".error-message")
      : field.parentElement.querySelector(".error-message");

  if (!field.validity.valid) {
    errorElement.style.display = "block";
    field.classList.add("error-border");
    return false;
  }

  field.classList.remove("error-border");
  errorElement.style.display = "none";
  return true;
}

form.querySelectorAll("input, textarea").forEach((input) => {
  input.addEventListener("blur", () => {
    validate(input);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  form.querySelectorAll("input, textarea").forEach((input) => {
    const validInput = validate(input);

    if (!validInput) {
      isValid = false;
    }
  });

  if (isValid) {
    form.reset();
  } else {
    form.querySelector(":invalid").focus();
  }
});
