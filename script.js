
// Portfolio JavaScript

console.log("Welcome to Durga's Portfolio!");

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("form-status");

    if (name === "" || email === "" ||
        subject === "" || message === "") {

        status.textContent = "Please fill all the fields.";
        status.style.color = "red";

    } else {

        status.textContent =
            "Form validated successfully! Email delivery is not connected yet.";

        status.style.color = "#38bdf8";
    }

});
const currentYear = new Date().getFullYear();

document.getElementById("year").textContent = currentYear;


const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

const roles = [
    "Data Science Student",
    "Aspiring Full Stack Developer",
    "Python Developer",
    "AI Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingText = document.getElementById("typing-text");

function typeEffect() {

    const currentRole = roles[roleIndex];

    typingText.textContent =
        currentRole.substring(0, charIndex);

    if (!isDeleting && charIndex === currentRole.length) {

        isDeleting = true;
        setTimeout(typeEffect, 1500);
        return;

    }

    if (isDeleting && charIndex === 0) {

        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;

    } else {

        charIndex += isDeleting ? -1 : 1;

    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);

}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typeEffect();
}


const sections = document.querySelectorAll(
    "section:not(#home)"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.1
});

sections.forEach(function (section) {

    section.classList.add("reveal");

    observer.observe(section);

});

const allSections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    allSections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {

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


const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth"
    });

});
