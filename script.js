/**
 * SunShield SPF 50+ Sunscreen Premium Logic
 * Handles 3D Hover physics, Lenis Smooth Scroll, and GSAP reveals.
 */

// 1. Lenis Smooth Scroll Initialization
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    smoothTouch: false, // Default tap scroll for mobile
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. GSAP Registrations
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

document.addEventListener("DOMContentLoaded", () => {
    
    // 3. Custom Cursor Follower (Desktop Only check in CSS)
    const cursor = document.querySelector(".cursor");
    const cursorFollower = document.querySelector(".cursor-follower");
    
    // Only map cursor if it's visible (which CSS handles via display: none on mobile)
    document.addEventListener("mousemove", (e) => {
        if(window.innerWidth > 768) {
            gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
            gsap.to(cursorFollower, { x: e.clientX, y: e.clientY, duration: 0.3 });
        }
    });

    document.querySelectorAll("a, button, .glass").forEach((el) => {
        el.addEventListener("mouseenter", () => {
            if(window.innerWidth > 768) {
                gsap.to(cursorFollower, { 
                    width: 70, 
                    height: 70, 
                    backgroundColor: "rgba(255, 183, 77, 0.1)", 
                    borderColor: "rgba(255, 183, 77, 0.5)",
                    duration: 0.3 
                });
            }
        });
        el.addEventListener("mouseleave", () => {
            if(window.innerWidth > 768) {
                gsap.to(cursorFollower, { 
                    width: 40, 
                    height: 40, 
                    backgroundColor: "rgba(26, 26, 26, 0.03)", 
                    borderColor: "var(--text-primary)",
                    duration: 0.3 
                });
            }
        });
    });

    // 4. Hero Background Carousel (Subtle Zoom & Fade)
    const heroImgs = document.querySelectorAll(".carousel-img");
    let activeImg = 0;
    
    function switchCarousel() {
        if(heroImgs.length < 2) return;
        heroImgs[activeImg].classList.remove("active");
        activeImg = (activeImg + 1) % heroImgs.length;
        heroImgs[activeImg].classList.add("active");
    }
    setInterval(switchCarousel, 6000);

    // 5. Initial Hero Load Animations
    const heroTl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.5 } });
    
    heroTl.to(".hero-title", { opacity: 1, y: 0, delay: 0.2 })
          .to(".hero-product-container", { opacity: 1, y: 0, duration: 2 }, "-=1.2")
          .to(".hero-subline", { opacity: 1, y: 0 }, "-=1.3")
          .to(".hero-cta", { opacity: 1, y: 0 }, "-=1.3");

    // 6. Hero 3D Parallax Mouse Tracking
    const productImg = document.getElementById("main-product-img");
    const heroSection = document.getElementById("hero");

    if (productImg && heroSection) {
        heroSection.addEventListener("mousemove", (e) => {
            if(window.innerWidth > 768) { // Only do complex 3D tracking on larger screens
                const rect = heroSection.getBoundingClientRect();
                // Normalized coordinates between -1 and 1
                const xVal = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                const yVal = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
                
                gsap.to(productImg, {
                    rotationY: xVal * 15,
                    rotationX: -yVal * 15,
                    x: xVal * 20,
                    y: yVal * 20,
                    duration: 1,
                    ease: "power2.out"
                });
            }
        });
        
        // Reset position when leaving hero
        heroSection.addEventListener("mouseleave", () => {
            gsap.to(productImg, {
                rotationY: 0,
                rotationX: 0,
                x: 0,
                y: 0,
                duration: 1.5,
                ease: "power2.out"
            });
        });
    }

    // 7. ScrollReveal Animations via ScrollTrigger
    gsap.utils.toArray(".reveal").forEach((elem) => {
        gsap.to(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 85%", // Trigger slightly before it hits the viewport entirely
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // 8. Mobile Sticky CTA Reveal Logic
    const mobileCTA = document.querySelector(".mobile-sticky-cta");
    if(mobileCTA) {
        // Only show CTA after hero section is scrolled past
        gsap.to(mobileCTA, {
            scrollTrigger: {
                trigger: ".hero",
                start: "bottom center", // Start when bottom of hero hits center of screen
                toggleActions: "play none none reverse"
            },
            display: "block",
            opacity: 1,
            duration: 0.5
        });
    }

    // 9. Smooth Anchor Scrolling override
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === "#") return;
            const target = document.querySelector(targetId);
            if(target) {
                lenis.scrollTo(target, { offset: -80 }); // Offset for potential sticky headers/offer bars
            }
        });
    });
    // 10. Mid-Page 3D Scroll Rotation
    const midBottle = document.getElementById("mid-scroll-bottle");
    if(midBottle) {
        gsap.to(midBottle, {
            scrollTrigger: {
                trigger: ".mid-3d-wrap",
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            },
            rotationY: 360,
            y: -50,
            ease: "none"
        });
        
        // Floating Labels Parallax
        gsap.to(".mid-label-1", { scrollTrigger: { trigger: ".mid-3d-wrap", scrub: 1 }, y: -150 });
        gsap.to(".mid-label-2", { scrollTrigger: { trigger: ".mid-3d-wrap", scrub: 1.5 }, y: -200 });
        gsap.to(".mid-label-3", { scrollTrigger: { trigger: ".mid-3d-wrap", scrub: 0.8 }, y: -100 });
        gsap.to(".mid-label-4", { scrollTrigger: { trigger: ".mid-3d-wrap", scrub: 1.2 }, y: -180 });
    }
});
