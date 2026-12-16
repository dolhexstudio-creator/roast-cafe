
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");

    const isOpen = menuToggle.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);

});

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".story-content, .story-image, .product-card, .special-card, .visit-item"
);

const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// BACK TO TOP BUTTON

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// HERO SLIDER

const slides = [
    {
        number: "01 / 03",
        image: "hero-bg.webp"
    },
    {
        number: "02 / 03",
        image: "images/slide-2.jpg"
    },
    {
        number: "03 / 03",
        image: "images/slide-3.jpg"
    }
];

let currentSlide = 0;

const slideNumber = document.getElementById("slide-number");
const prevSlide = document.getElementById("prev-slide");
const nextSlide = document.getElementById("next-slide");
const hero = document.querySelector(".hero");

function showSlide(index) {

    currentSlide = index;

    hero.style.backgroundImage = `
        linear-gradient(
            90deg,
            rgba(10, 5, 2, 0.35),
            rgba(10, 5, 2, 0.05)
        ),
        url("${slides[currentSlide].image}")
    `;

    slideNumber.textContent = slides[currentSlide].number;
}

nextSlide.addEventListener("click", function () {
    let nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
});

prevSlide.addEventListener("click", function () {
    let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prevIndex);
});
