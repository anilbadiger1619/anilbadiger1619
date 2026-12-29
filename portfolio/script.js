// ===== Mobile navigation =====
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    document.body.classList.toggle("menu-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        document.body.classList.remove("menu-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// ===== Header, back-to-top, and active navigation =====
const header = document.getElementById("header");
const backToTop = document.getElementById("back-to-top");
const sections = document.querySelectorAll("main section[id]");

function updateScrollUI() {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 30);
    backToTop.classList.toggle("visible", scrollY > 550);

    let currentSection = "home";
    sections.forEach((section) => {
        if (scrollY >= section.offsetTop - 160) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
    });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// ===== Scroll reveal animations =====
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px"
});

revealElements.forEach((element) => revealObserver.observe(element));

// ===== Contact form: open the user's email app with completed details =====
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailSubject = encodeURIComponent(subject);
    const emailBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    formStatus.textContent = "Opening your email app...";
    window.location.href = `mailto:anilbadiger@example.com?subject=${emailSubject}&body=${emailBody}`;

    setTimeout(() => {
        formStatus.textContent = "If your email app did not open, email anilbadiger@example.com directly.";
    }, 1800);
});
