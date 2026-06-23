/**
 * Patio Padel Club - carousel, reveal, mobile nav, light parallax
 */
(function () {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    const step = () => Math.min(carousel.offsetWidth * 0.85, 400);

    document.querySelectorAll("[data-carousel-prev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        carousel.scrollBy({ left: -step(), behavior: reducedMotion ? "auto" : "smooth" });
      });
    });

    document.querySelectorAll("[data-carousel-next]").forEach((btn) => {
      btn.addEventListener("click", () => {
        carousel.scrollBy({ left: step(), behavior: reducedMotion ? "auto" : "smooth" });
      });
    });
  }

  const header = document.querySelector("[data-header]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");

  if (navToggle && mobileNav && header) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
      header.classList.toggle("is-open", !open);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
        header.classList.remove("is-open");
      });
    });
  }

  const revealTargets = document.querySelectorAll("[data-reveal], [data-reveal-item]");
  if (revealTargets.length) {
    if (reducedMotion) {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    } else if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      revealTargets.forEach((el) => {
        const delay = Number(el.dataset.revealDelay || 0) * 0.08;
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
      );
      revealTargets.forEach((el) => observer.observe(el));
    }
  }

  if (!reducedMotion && window.gsap) {
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      const amount = Number(el.dataset.parallax || 0.1);
      gsap.to(el, {
        y: amount * 80,
        ease: "none",
        scrollTrigger: {
          trigger: el.closest(".hero") || el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    const heroImg = document.querySelector("[data-parallax-img]");
    if (heroImg) {
      gsap.to(heroImg, {
        y: 24,
        ease: "none",
        scrollTrigger: {
          trigger: heroImg.closest(".hero"),
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }
})();
