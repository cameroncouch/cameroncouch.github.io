const contactForm = document.querySelector("#contact-form");
const formSuccess = document.querySelector("#form-success");
const newResponseButton = document.querySelector("#new-response-button");
const submitContactButton = document.querySelector("#submit-contact-button");
const phoneField = document.querySelector("#phone");
const emailField = document.querySelector("#email");
const termsConsent = document.querySelector("#terms-consent");
const smsConsent = document.querySelector("#sms-consent");
const termsError = document.querySelector("#terms-error");
const smsError = document.querySelector("#sms-error");

function setConsentError(checkbox, errorElement, isValid) {
  errorElement.hidden = isValid;
  checkbox.setAttribute("aria-invalid", String(!isValid));
  return isValid;
}

function validateForm() {
  const phone = String(phoneField.value || "").trim();
  const phoneDigits = phone.replace(/\D/g, "");
  const phoneFormat = /^[+\d\s().-]+$/.test(phone);
  const phoneIsValid = phoneFormat && phoneDigits.length >= 7 && phoneDigits.length <= 15;

  phoneField.setCustomValidity(phoneIsValid ? "" : "Enter a valid phone number.");
  const phoneValid = phoneField.reportValidity();
  const emailValid = emailField.reportValidity();
  const termsValid = setConsentError(termsConsent, termsError, termsConsent.checked);
  const smsValid = setConsentError(smsConsent, smsError, smsConsent.checked);

  if (!phoneValid) {
    phoneField.focus();
  } else if (!emailValid) {
    emailField.focus();
  } else if (!termsValid) {
    termsConsent.focus();
  } else if (!smsValid) {
    smsConsent.focus();
  }

  return phoneValid && emailValid && termsValid && smsValid;
}

function showThankYou() {
  contactForm.hidden = true;
  formSuccess.hidden = false;
  formSuccess.focus();
}

contactForm.addEventListener("submit", event => {
  if (!validateForm()) {
    event.preventDefault();
    return;
  }

  showThankYou();
});

submitContactButton.addEventListener("click", event => {
  if (!validateForm()) {
    event.preventDefault();
    return;
  }

  showThankYou();
});

newResponseButton.addEventListener("click", () => {
  contactForm.reset();
  phoneField.value = "";
  emailField.value = "";
  termsConsent.checked = false;
  smsConsent.checked = false;
  phoneField.setCustomValidity("");
  setConsentError(termsConsent, termsError, true);
  setConsentError(smsConsent, smsError, true);
  formSuccess.hidden = true;
  contactForm.hidden = false;
  contactForm.querySelector("md-outlined-text-field").focus();
});