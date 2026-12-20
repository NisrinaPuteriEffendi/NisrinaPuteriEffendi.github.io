
// ========================================
// PERSONAL ACADEMIC PORTFOLIO
// Main JavaScript
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // Smooth navigation
    const navigationLinks = document.querySelectorAll(
        '.nav-links a, .hero-actions a, .nav-button, .logo'
    );

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // Reveal sections when scrolling
    const sections = document.querySelectorAll(
        '.about, .projects'
    );

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    sections.forEach(function (section) {
        observer.observe(section);
    });

});
