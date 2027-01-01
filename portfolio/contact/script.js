window.initContact = () => {
    const form = document.querySelector("[data-contact-form]");
    const status = document.querySelector("[data-form-status]");
    form.addEventListener("submit", event => {
        event.preventDefault();
        const data = new FormData(form);
        const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
        const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
        status.textContent = "Opening your email app…";
        window.location.href = `mailto:anilbadiger1619@gmail.com?subject=${subject}&body=${body}`;
    });
};
