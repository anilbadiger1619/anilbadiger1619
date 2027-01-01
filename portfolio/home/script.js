window.initHome = () => {
    const resumeLink = document.querySelector("[data-resume-placeholder]");
    const note = document.querySelector("[data-resume-note]");
    resumeLink.addEventListener("click", event => {
        event.preventDefault();
        note.textContent = "Resume not provided yet. Add your PDF path to home/index.html.";
    });
};
