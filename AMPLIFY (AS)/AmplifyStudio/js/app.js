/* =========================================================
   APP.JS — AMPLIFY STUDIO
   Editorial Interactive System
========================================================= */
/* =========================================================
   DOM READY
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    initializeLoader();
    initializeCursor();
    initializePageTransitions();
    initializeRevealAnimations();
    initializeMagneticButtons();
    initializeSmoothScrollIndicator();
    initializeHeaderBehavior();
    initializeMobileMenu();
    initializeImageParallax();
    initializeMarqueePause();
});
/* =========================================================
   LOADER
========================================================= */
function initializeLoader() {
    const loader = document.querySelector(".site-loader");
    if (!loader) return;
    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.classList.add("hidden");
        }, 1200);
    });
}
/* =========================================================
   CUSTOM CURSOR
========================================================= */
function initializeCursor() {
    const cursor = document.querySelector(".custom-cursor");
    if (!cursor) return;
    /* =========================
       MOUSE MOVE
    ========================= */
    window.addEventListener("mousemove", (event) => {
        cursor.style.left = `${event.clientX}px`;
        cursor.style.top = `${event.clientY}px`;
    });
    /* =========================
       HOVER STATES
    ========================= */
    const interactiveElements = document.querySelectorAll(
        "a, button, .portfolio-image, .hover-lift"
    );
    interactiveElements.forEach((element) => {
        element.addEventListener("mouseenter", () => {
            cursor.classList.add("active");
        });
        element.addEventListener("mouseleave", () => {
            cursor.classList.remove("active");
        });
    });
}
/* =========================================================
   PAGE TRANSITIONS
========================================================= */
function initializePageTransitions() {
    const transitionLayer = document.querySelector(".page-transition");
    if (!transitionLayer) return;
    /* =========================
       INTERNAL LINKS
    ========================= */
    const links = document.querySelectorAll("a[href]");
    links.forEach((link) => {
        const href = link.getAttribute("href");
        /* =========================
           FILTERS
        ========================= */
        if (
            href.startsWith("#") ||
            href.startsWith("mailto") ||
            href.startsWith("tel") ||
            link.hasAttribute("target")
        ) {
            return;
        }
        /* =========================
           TRANSITION
        ========================= */
        link.addEventListener("click", (event) => {
            event.preventDefault();
            transitionLayer.classList.add("active");
            setTimeout(() => {
                window.location.href = href;
            }, 700);
        });
    });
}
/* =========================================================
   REVEAL ON SCROLL
========================================================= */
function initializeRevealAnimations() {
    const revealElements = document.querySelectorAll(
        ".fade-up, .fade-left, .fade-right, .scale-in, .blur-appear"
    );
    if (!revealElements.length) return;
    /* =========================
       OBSERVER
    ========================= */
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = "running";
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
        }
    );
    /* =========================
       INITIAL STATE
    ========================= */
    revealElements.forEach((element) => {
        element.style.animationPlayState = "paused";
        observer.observe(element);
    });
}
/* =========================================================
   MAGNETIC BUTTONS
========================================================= */
function initializeMagneticButtons() {
    const magneticButtons = document.querySelectorAll(
        ".magnetic-button"
    );
    if (!magneticButtons.length) return;
    magneticButtons.forEach((button) => {
        button.addEventListener("mousemove", (event) => {
            const bounds = button.getBoundingClientRect();
            const x =
                event.clientX - bounds.left - bounds.width / 2;
            const y =
                event.clientY - bounds.top - bounds.height / 2;
            button.style.transform =
                `translate(${x * 0.12}px, ${y * 0.12}px)`;
        });
        button.addEventListener("mouseleave", () => {
            button.style.transform =
                "translate(0px, 0px)";
        });
    });
}
/* =========================================================
   SCROLL INDICATOR
========================================================= */
function initializeSmoothScrollIndicator() {
    const scrollButton = document.querySelector(
        ".scroll-indicator"
    );
    if (!scrollButton) return;
    scrollButton.addEventListener("click", () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
        });
    });
}
/* =========================================================
   HEADER BEHAVIOR
========================================================= */
function initializeHeaderBehavior() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    let lastScroll = 0;
    window.addEventListener("scroll", () => {
        const currentScroll = window.scrollY;
        /* =========================
           BACKGROUND
        ========================= */
        if (currentScroll > 40) {
            header.style.background =
                "rgba(245, 245, 245, 0.78)";
            header.style.borderBottom =
                "1px solid rgba(13, 13, 13, 0.06)";
        } else {
            header.style.background =
                "rgba(245, 245, 245, 0.55)";
            header.style.borderBottom =
                "1px solid rgba(13, 13, 13, 0.04)";
        }
        /* =========================
           HIDE / SHOW
        ========================= */
        if (
            currentScroll > lastScroll &&
            currentScroll > 120
        ) {
            header.style.transform =
                "translateY(-100%)";
        } else {
            header.style.transform =
                "translateY(0%)";
        }
        lastScroll = currentScroll;
    });
}
/* =========================================================
   MOBILE MENU
========================================================= */
function initializeMobileMenu() {
    const menuButton =
        document.querySelector(".menu-toggle");
    const navigation =
        document.querySelector(".main-navigation");
    if (!menuButton || !navigation) return;
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("mobile-active");
        menuButton.classList.toggle("active");
        /* =========================
           BODY LOCK
        ========================= */
        if (
            navigation.classList.contains("mobile-active")
        ) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    });
}
/* =========================================================
   IMAGE PARALLAX
========================================================= */
function initializeImageParallax() {
    const parallaxImages = document.querySelectorAll(
        ".parallax-image"
    );
    if (!parallaxImages.length) return;
    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;
        parallaxImages.forEach((container) => {
            const image = container.querySelector("img");
            if (!image) return;
            const rect =
                container.getBoundingClientRect();
            const offset =
                rect.top * -0.04;
            image.style.transform =
                `translateY(${offset}px) scale(1.08)`;
        });
    });
}
/* =========================================================
   MARQUEE PAUSE
========================================================= */
function initializeMarqueePause() {
    const marquees =
        document.querySelectorAll(".marquee");
    if (!marquees.length) return;
    marquees.forEach((marquee) => {
        const track =
            marquee.querySelector(".marquee-track");
        if (!track) return;
        marquee.addEventListener("mouseenter", () => {
            track.style.animationPlayState =
                "paused";
        });
        marquee.addEventListener("mouseleave", () => {
            track.style.animationPlayState =
                "running";
        });
    });
}
/* =========================================================
   ACTIVE NAVIGATION
========================================================= */
(function activeNavigation() {
    const currentPage =
        window.location.pathname.split("/").pop();
    const navLinks =
        document.querySelectorAll(".nav-item a");
    navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (!href) return;
        if (
            href.includes(currentPage)
        ) {
            link.style.opacity = "1";
            link.style.fontWeight = "700";
        }
    });
})();
/* =========================================================
   SMOOTH APPEAR
========================================================= */
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});
/* =========================================================
   RESIZE RESET
========================================================= */
window.addEventListener("resize", () => {
    const navigation =
        document.querySelector(".main-navigation");
    if (
        window.innerWidth > 1024 &&
        navigation
    ) {
        navigation.classList.remove("mobile-active");
        document.body.style.overflow = "";
    }
});
/* =========================================================
   PERFORMANCE
========================================================= */
let ticking = false;
window.addEventListener("scroll", () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            ticking = false;
        });
        ticking = true;
    }
});
/* =========================================================
   CONSOLE SIGNATURE
========================================================= */
console.log(
    "%cAMPLIFY STUDIO",
    `
    color: #0D0D0D;
    font-size: 20px;
    font-weight: 800;
    `
);
console.log(
    "%cDesigned with editorial precision.",
    `
    color: #777;
    font-size: 12px;
    `
);
/* SCROLL MANTEQUILLA */
const initLenis = () => {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
        lerp: 0.1,
    });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
};
const script = document.createElement('script');
script.src = "https://unpkg.com/@studio-freight/lenis@1.0.33/dist/lenis.min.js";
script.onload = initLenis;
document.head.appendChild(script);
/* SCROLL MANTEQUILLA ACTIVADO */
const initLenis = () => {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
        lerp: 0.1,
    });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
};
const script = document.createElement('script');
script.src = "https://unpkg.com/@studio-freight/lenis@1.0.33/dist/lenis.min.js";
script.onload = initLenis;
document.head.appendChild(script);

document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader Logic
    const loader = document.querySelector('.site-loader');
    window.addEventListener('load', () => {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
    });

    // 2. Cursor Logic
    const cursor = document.querySelector('.custom-cursor');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // 3. Page Transition Logic
    const transitionLayer = document.querySelector('.page-transition');
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#')) {
                e.preventDefault();
                transitionLayer.classList.add('active');
                setTimeout(() => window.location.href = href, 600);
            }
        });
    });
});