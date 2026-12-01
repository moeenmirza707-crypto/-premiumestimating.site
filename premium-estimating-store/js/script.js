"use strict";

document.addEventListener("DOMContentLoaded", function () {
  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.querySelector(".primary-nav");

  function closeMenu() {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("nav-open", !isOpen);
    });

    navigation.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 700) closeMenu();
    });
  }

  document.querySelectorAll("[data-current-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });

  var contactForm = document.querySelector("#estimate-form");
  if (contactForm) {
    var status = document.querySelector("#form-status");
    var fields = Array.prototype.slice.call(contactForm.querySelectorAll("input[required], select[required], textarea[required]"));

    function validateField(field) {
      var error = field.parentElement.querySelector(".field-error");
      var message = "";
      if (field.validity.valueMissing) {
        message = "Please complete this field.";
      } else if (field.type === "email" && field.validity.typeMismatch) {
        message = "Enter a valid email address.";
      } else if (field.validity.tooShort) {
        message = "Please add a little more detail.";
      }
      field.setAttribute("aria-invalid", message ? "true" : "false");
      if (error) error.textContent = message;
      return !message;
    }

    fields.forEach(function (field) {
      field.addEventListener("blur", function () { validateField(field); });
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
      field.addEventListener("change", function () {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
    });

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var isValid = fields.map(validateField).every(Boolean);
      if (!isValid) {
        status.textContent = "Please review the highlighted fields. Your request has not been sent.";
        var firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      status.textContent = "Your details have not been sent: this form is not connected to a submission service. Please contact the business directly using contact details provided to you.";
    });
  }

  var projectType = document.querySelector("#project-type");
  var serviceQuery = new URLSearchParams(window.location.search).get("service");
  if (projectType && serviceQuery) {
    var normalizedService = serviceQuery.toLowerCase();
    var matchingOption = Array.prototype.find.call(projectType.options, function (option) {
      return option.textContent.toLowerCase().indexOf(normalizedService) !== -1;
    });
    if (matchingOption) projectType.value = matchingOption.value || matchingOption.textContent;
  }
});
