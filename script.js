// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", (event) => {

    // 1. Initial Hero Animations
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    heroTl.from(".logo", { y: -20, opacity: 0, duration: 0.8 })
        .from(".nav-links a", { y: -20, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.6")
        .from("#obsidian .section-indicator", { x: -50, opacity: 0, duration: 0.8 }, "-=0.4")
        .from("#obsidian .section-title", { x: -50, opacity: 0, duration: 1 }, "-=0.6")
        .from("#obsidian .section-desc", { opacity: 0, duration: 0.8 }, "-=0.4")
        .from("#obsidian .media-container", { scale: 0.9, opacity: 0, filter: "blur(10px)", duration: 1.5 }, "-=1");

    // 2. Scroll Parallax and Reveal Animations for Panels
    const panels = gsap.utils.toArray('.panel:not(#obsidian)');

    panels.forEach((panel, i) => {
        const textElements = panel.querySelectorAll(".section-indicator, .section-title, .section-desc, .spec-list li, .action-btn");
        const imageContainer = panel.querySelector(".media-container");
        const parallaxImg = panel.querySelector(".parallax-img");

        // Reveal text on scroll
        gsap.from(textElements, {
            scrollTrigger: {
                trigger: panel,
                start: "top 75%",
                toggleActions: "play none none reverse"
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out"
        });

        // Reveal image container with zoom effect
        if (imageContainer) {
            gsap.from(imageContainer, {
                scrollTrigger: {
                    trigger: panel,
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                },
                x: panel.classList.contains('reverse') ? -50 : 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
        }

        // Image Parallax within container
        if (parallaxImg) {
            gsap.to(parallaxImg, {
                scrollTrigger: {
                    trigger: panel,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                },
                y: "15%",
                ease: "none"
            });
        }
    });

    // 4. Hamburger Menu Logic
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link (mobile)
        links.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
});
