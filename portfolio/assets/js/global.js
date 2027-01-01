document.addEventListener("DOMContentLoaded", async () => {
    const main = document.querySelector("#page-content");
    const sections = [
        ["home", "home/index.html"],
        ["about", "about/index.html"],
        ["certificate", "certificate/index.html"],
        ["projects", "projects/index.html"],
        ["contact", "contact/index.html"]
    ];

    try {
        const responses = await Promise.all(sections.map(([, path]) => fetch(path)));
        responses.forEach((response, index) => {
            if (!response.ok) throw new Error(`Could not load ${sections[index][0]} section (${response.status})`);
        });
        const html = await Promise.all(responses.map(response => response.text()));
        main.innerHTML = html.join("");
    } catch (error) {
        main.innerHTML = `<section class="section container"><h1>Section loading error</h1><p>${error.message}</p><p>Run this website through a local server, not by opening the file directly.</p></section>`;
        console.error(error);
        return;
    }

    const initFunctions = ["initHome", "initAbout", "initCertificate", "initProjects", "initContact"];
    initFunctions.forEach(name => {
        if (typeof window[name] === "function") window[name]();
    });

    setupNavigation();
    setupRevealAnimations();
});

function setupNavigation() {
    const header = document.querySelector(".header");
    const toggle = document.querySelector(".nav__toggle");
    const menu = document.querySelector(".nav__menu");
    const links = [...document.querySelectorAll(".nav__link")];
    const sections = [...document.querySelectorAll("main section[id]")];

    const closeMenu = () => {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    };
    toggle.addEventListener("click", () => {
        const open = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("menu-open", open);
    });
    links.forEach(link => link.addEventListener("click", closeMenu));

    const updateScrollState = () => {
        header.classList.toggle("scrolled", window.scrollY > 20);
        document.querySelector(".back-to-top").classList.toggle("visible", window.scrollY > 500);
        const current = sections.findLast(section => section.getBoundingClientRect().top <= 130)?.id || "home";
        links.forEach(link => link.classList.toggle("active", link.hash === `#${current}`));
    };
    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();
}

function setupRevealAnimations() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
        items.forEach(item => item.classList.add("visible"));
        return;
    }
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: .12 });
    items.forEach(item => observer.observe(item));
}
