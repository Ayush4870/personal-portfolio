// ================= MOBILE MENU =================

const menuBtn = document.querySelector("#menu");
const navbar = document.querySelector(".navbar");

menuBtn.onclick = () => {
    menuBtn.classList.toggle("bx-x");
    navbar.classList.toggle("active");
};

// ================= ACTIVE NAVBAR =================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header nav a");

window.addEventListener("scroll", () => {

    let top = window.scrollY;

    sections.forEach(sec => {

        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if (top >= offset && top < offset + height) {

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(`header nav a[href="#${id}"]`);

            if (activeLink) {
                activeLink.classList.add("active");
            }

            // Animation trigger
            sec.classList.add("start-animation");
        }
    });

    // ================= STICKY HEADER =================

    const header = document.querySelector(".header");

    if (window.scrollY > 100) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }

    // ================= CLOSE MENU ON SCROLL =================

    menuBtn.classList.remove("bx-x");
    navbar.classList.remove("active");
});

// ================= CLOSE MENU WHEN CLICK LINK =================

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        menuBtn.classList.remove("bx-x");
        navbar.classList.remove("active");

    });

});

// ================= SCROLL REVEAL ANIMATION =================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".content, .skill-box, .text-content, .about-container")
.forEach(el => {
    observer.observe(el);
});

// ================= TYPING EFFECT =================

const text = ["Frontend Developer", "Web Designer", "React Developer"];

let speed = 100;
let textIndex = 0;
let charIndex = 0;

const typingText = document.querySelector(".text-animation h2");

function typeText() {

    if (charIndex < text[textIndex].length) {

        typingText.textContent += text[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeText, speed);

    } else {

        setTimeout(eraseText, 1500);

    }
}

function eraseText() {

    if (charIndex > 0) {

        typingText.textContent = text[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseText, 50);

    } else {

        textIndex++;

        if (textIndex >= text.length) {
            textIndex = 0;
        }

        setTimeout(typeText, 500);
    }
}

// ================= START TYPING =================

document.addEventListener("DOMContentLoaded", () => {

    if (text.length) {
        setTimeout(typeText, 1000);
    }

});