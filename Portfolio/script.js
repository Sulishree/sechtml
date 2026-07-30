// ===============================
// Smooth Scrolling
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ===============================
// Active Navigation Link
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ===============================
// Navbar Background on Scroll
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "#020617";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";

    } else {

        header.style.background = "#0f172a";
        header.style.boxShadow = "0 3px 10px rgba(0,0,0,0.2)";

    }

});

// ===============================
// Fade-in Animation on Scroll
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

sections.forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});

// ===============================
// Hero Text Typing Effect
// ===============================

const text = "Frontend Developer";
const heading = document.querySelector(".hero-content h2");

let i = 0;

heading.textContent = "";

function typeWriter() {

    if (i < text.length) {

        heading.textContent += text.charAt(i);
        i++;

        setTimeout(typeWriter, 100);

    }

}

window.onload = typeWriter;