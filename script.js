 const form = document.querySelector(".form-container");

const firstName = document.querySelector("#first-name");
const lastName = document.querySelector("#last-name");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");

const firstNameError = document.querySelector("#first-name-error");
const lastNameError = document.querySelector("#last-name-error");
const emailError = document.querySelector("#email-error");
const queryError = document.querySelector("#query-error");
const messageError = document.querySelector("#message-error");
const consentError = document.querySelector("#consent-error");

const success = document.querySelector(".success-message");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    firstNameError.style.display = "none";
    lastNameError.style.display = "none";
    emailError.style.display = "none";
    queryError.style.display = "none";
    messageError.style.display = "none";
    consentError.style.display = "none";

    if (firstName.value.trim() === "") {
    firstNameError.style.display = "block";
    firstName.classList.add("input-error");
    valid = false;
    } else {
    firstNameError.style.display = "none";
    firstName.classList.remove("input-error");
}

    if (lastName.value.trim() === "") {
        lastNameError.style.display = "block";
        lastName.classList.add("input-error");
        valid = false;
    }else{
      lastNameError.style.display = "none";
      lastName.classList.remove("input-error");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.value.trim())) {
        emailError.style.display = "block";
        email.classList.add("input-error");
        valid = false;
    }else{
      emailError.style.display = "none";
      email.classList.remove("input-error");
    }

    const checked = document.querySelector('input[name="query"]:checked');

   if (!checked) {
    queryError.style.display = "block";
    valid = false;
} else {
    queryError.style.display = "none";
}

    if (message.value.trim() === "") {
    messageError.style.display = "block";
    message.classList.add("input-error");
    valid = false;
    } else {
    messageError.style.display = "none";
    message.classList.remove("input-error");
    }

   if (!consent.checked) {
    consentError.style.display = "block";
    consent.classList.add("input-error");
    valid = false;
     } else {
    consentError.style.display = "none";
    consent.classList.remove("input-error");
}

    if (valid) {
        success.style.display = "block";
        form.reset();

        setTimeout(() => {
            success.style.display = "none";
        }, 5000);
    }
});

