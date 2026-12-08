// =========================
// Mobile Navigation
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("navMenu");
const navLinks = navMenu.querySelectorAll("a");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("active");
});


// Close menu after clicking a navigation link
navLinks.forEach(function (link) {

    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
    });

});


// =========================
// Active Navigation Link
// =========================

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// =========================
// Contact Form
// =========================

const contactForm = document.querySelector(".contact-form");
const formMessage = document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        formMessage.className = "form-message";
        formMessage.textContent = "";

        if (name === "" || email === "" || message === "") {

            formMessage.textContent = "Please fill all fields.";
            formMessage.classList.add("error");

            return;
        }

        if (!email.includes("@") || !email.includes(".")) {

            formMessage.textContent = "Please enter a valid email address.";
            formMessage.classList.add("error");

            return;
        }

        formMessage.textContent =
            "Thank you, " + name + "! Your message has been received.";

        formMessage.classList.add("success");

        contactForm.reset();
    });
}