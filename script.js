const navLinks = document.querySelector("#nav-links");
const contactForm = document.querySelector("#contact-form");

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("is-open");
  }
});

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Message Sent Successfully!");

  contactForm.reset();
});