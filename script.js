async function loadComponent(file, target) {
    const response = await fetch(file);
    const html = await response.text();
    document.querySelector(target).innerHTML = html;
}

loadComponent("components/navbar.html", "#site-header");
loadComponent("components/footer.html", "#site-footer");

// Funktion för dagens citat
function showQuote(button) {
    const quote = button.dataset.quote;
    const target = document.querySelector(
        '[data-js-target="quote-output"]'
    );

    target.textContent = quote;
}

// Funktion projektets namn
function showProject(button) {
    const project = button.dataset.project;
    const target = document.querySelector(
        '[data-js-target="project-output"]'
    );

    target.textContent = project;
}

// Mappar action till motsvarande funktion
const actions = {
    "show-quote": showQuote,
    "show-project": showProject
};

// Kopplar knapparna till funktionerna
document.querySelectorAll("[data-js-action]").forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.jsAction;
        const handler = actions[action];

        if (handler) {
            handler(button);
        }
    });
});