/* =========================================
   BRACE INNOVATION LTD
   Mobile Navigation
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Open and close hamburger menu
menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen ? "&times;" : "☰";

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});

// Close menu when a navigation link is clicked
const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

        menuToggle.setAttribute("aria-label", "Open navigation");

    });

});

// Close menu when clicking outside
document.addEventListener("click", (event) => {

    if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

        menuToggle.setAttribute("aria-label", "Open navigation");

    }

});
// =================================
// BRACE INNOVATION GALLERY FILTER
// =================================

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate the clicked button
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        // Show or hide gallery images
        galleryItems.forEach(item => {
            const itemCategory = item.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === itemCategory
            ) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }
        });

    });
});
// =================================
// SCROLL REVEAL ANIMATIONS
// =================================

const revealElements = document.querySelectorAll(
    ".section-heading, .service-card, .gallery-item, .location-info, .map-container, .contact-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});