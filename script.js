// Smooth scroll behavior for nav links
document.querySelectorAll("nav ul li a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const section = this.textContent.trim().toLowerCase();
        const target = document.getElementById(section);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Button click actions
document.querySelector(".main-btn").addEventListener("click", () => {
    alert("Welcome to the coffee shop! Browse our products below.");
});

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.textContent.includes("Learn")) {
            alert("Thanks for your interest! More content coming soon.");
        }
    });
});

// Card hover effect using JS (adds/removes class)
const cards = document.querySelectorAll(".card");
cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.05)";
        card.style.transition = "transform 0.3s ease";
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});

// Add current year in footer
const footerPara = document.querySelector(".para");
const currentYear = new Date().getFullYear();
footerPara.innerHTML = `&copy; ${currentYear} karanbagga | provided by <span>karan</span>`;
