import { loadTimeline, loadAstronauts } from './data-loader.js';

gsap.registerPlugin(ScrollTrigger);

// Startposition: nach unten scrollen
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('start-bottom');
    window.scrollTo(0, document.body.scrollHeight);

    // Titel-Einblendung
    gsap.to("#title", {
        autoAlpha: 1,
        duration: 2,
        delay: 3
    });

    // Timeline-Items laden
    loadTimeline();
    loadAstronauts();

    // ScrollTrigger für Timeline-Items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        gsap.to(item, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: item,
                start: "top 80%",
                toggleClass: "is-active"
            }
        });
    });
});