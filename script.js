console.log("Welcome to Spice Garden!");

const cards = document.querySelectorAll(".food-card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

cards.forEach(card => {
    card.classList.add("reveal");
    observer.observe(card);
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to " + link.textContent);
    });
});

document.querySelector(".whatsapp").addEventListener("click", () => {
    console.log("Opening WhatsApp...");
});
