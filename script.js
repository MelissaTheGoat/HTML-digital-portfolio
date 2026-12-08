async function loadComponent(file, target) {
    const response = await fetch(file);
    const html = await response.text();
    document.querySelector(target).innerHTML = html;
}

loadComponent("components/navbar.html", "#site-header");
loadComponent("components/footer.html", "#site-footer");

const actions = {

    "show-quote"(button) {

        const quote = button.dataset.quote;

        const quoteOutput = document.querySelector(
            '[data-js-target="quote-output"]'
        );

        quoteOutput.textContent = quote;
    },

    "show-project"(button) {

        const project = button.dataset.project;

        const projectOutput = document.querySelector(
            '[data-js-target="project-output"]'
        );

        projectOutput.textContent = project;
    }
};

document.addEventListener("click", (event) => {

    const button = event.target.closest(
        "[data-js-action]"
    );

    if (!button) return;

    const actionName = button.dataset.jsAction;

    actions[actionName](button);
});