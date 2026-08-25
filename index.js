/* =========================================================
   LITTLE MISS UGANDA
   MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

if (navbarToggle && navbarMenu) {

    navbarToggle.addEventListener('click', () => {

        navbarToggle.classList.toggle('active');

        navbarMenu.classList.toggle('active');

    });


    /* Close menu when a link is clicked */

    const navLinks = navbarMenu.querySelectorAll('a');

    navLinks.forEach(link => {

        link.addEventListener('click', () => {

            navbarToggle.classList.remove('active');

            navbarMenu.classList.remove('active');

        });

    });


    /* Close menu when clicking outside */

    document.addEventListener('click', (event) => {

        const clickedInsideNavbar =
            event.target.closest('.navbar');

        if (!clickedInsideNavbar) {

            navbarToggle.classList.remove('active');

            navbarMenu.classList.remove('active');

        }

    });

}


/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {

    if (!header) return;

    if (window.scrollY > 40) {

        header.style.paddingTop = '8px';

    } else {

        header.style.paddingTop = '16px';

    }

});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements = document.querySelectorAll(
    '.intro-section, .pillar-card, .categories-intro, .category-card, .value-item, .board-header, .director-card, .cta-inner'
);


revealElements.forEach(element => {

    element.classList.add('reveal');

});


const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('show');

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   STAGGERED CARD REVEALS
========================================================= */

const cardGroups = [
    '.pillar-card',
    '.category-card',
    '.director-card',
    '.value-item'
];


cardGroups.forEach(selector => {

    const cards = document.querySelectorAll(selector);

    cards.forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 0.08}s`;

    });

});


/* =========================================================
   GOOGLE SHEETS REGISTRATION
========================================================= */

const scriptURL = '';

const form = document.forms['registerform'];


/*
   Only attach the form listener if the registration
   form exists on the current page.

   This prevents the homepage from throwing an error.
*/

if (form && scriptURL) {

    form.addEventListener('submit', (e) => {

        e.preventDefault();

        fetch(scriptURL, {
            method: 'POST',
            body: new FormData(form)
        })

        .then(response => {

            alert(
                'Thank you! Your registration has been submitted.'
            );

        })

        .then(() => {

            window.location.reload();

        })

        .catch(error => {

            console.error(
                'Error!',
                error.message
            );

        });

    });

}






















































/* =========================================================
   LITTLE MISS UGANDA
   CINEMATIC HERO CAROUSEL
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const slides =
        document.querySelectorAll(".hero-slide");

    const nextButton =
        document.querySelector(".hero-next");

    const prevButton =
        document.querySelector(".hero-prev");

    const currentNumber =
        document.querySelector(".slide-current");

    const progress =
        document.querySelectorAll(".progress-line");


    if (!slides.length) return;


    let current = 0;

    let autoplay;


    /* =====================================================
       UPDATE SLIDE
    ===================================================== */

    function showSlide(index) {

        if (index >= slides.length) {

            index = 0;

        }

        if (index < 0) {

            index = slides.length - 1;

        }


        slides.forEach((slide, i) => {

            slide.classList.remove("active");

            if (i === index) {

                slide.classList.add("active");

            }

        });


        progress.forEach((line, i) => {

            line.classList.toggle(
                "active",
                i === index
            );

        });


        currentNumber.textContent =
            String(index + 1).padStart(2, "0");


        current = index;

    }


    /* =====================================================
       NEXT
    ===================================================== */

    function nextSlide() {

        showSlide(current + 1);

        restartAutoplay();

    }


    /* =====================================================
       PREVIOUS
    ===================================================== */

    function previousSlide() {

        showSlide(current - 1);

        restartAutoplay();

    }


    /* =====================================================
       BUTTONS
    ===================================================== */

    nextButton?.addEventListener(
        "click",
        nextSlide
    );


    prevButton?.addEventListener(
        "click",
        previousSlide
    );


    /* =====================================================
       PROGRESS CLICK
    ===================================================== */

    progress.forEach((line, index) => {

        line.addEventListener(
            "click",
            () => {

                showSlide(index);

                restartAutoplay();

            }
        );

    });


    /* =====================================================
       AUTOPLAY
    ===================================================== */

    function startAutoplay() {

        autoplay = setInterval(() => {

            showSlide(current + 1);

        }, 6500);

    }


    function restartAutoplay() {

        clearInterval(autoplay);

        startAutoplay();

    }


    /* =====================================================
       PAUSE WHEN MOUSE IS OVER HERO
    ===================================================== */

    const hero =
        document.querySelector(".editorial-hero");


    hero?.addEventListener(
        "mouseenter",
        () => {

            clearInterval(autoplay);

        }
    );


    hero?.addEventListener(
        "mouseleave",
        () => {

            startAutoplay();

        }
    );


    /* =====================================================
       KEYBOARD
    ===================================================== */

    document.addEventListener(
        "keydown",
        (event) => {

            if (event.key === "ArrowRight") {

                nextSlide();

            }


            if (event.key === "ArrowLeft") {

                previousSlide();

            }

        }
    );


    /* =====================================================
       TOUCH SWIPE
    ===================================================== */

    let touchStartX = 0;

    let touchEndX = 0;


    hero?.addEventListener(
        "touchstart",
        (event) => {

            touchStartX =
                event.changedTouches[0].screenX;

        },
        { passive: true }
    );


    hero?.addEventListener(
        "touchend",
        (event) => {

            touchEndX =
                event.changedTouches[0].screenX;


            const distance =
                touchEndX - touchStartX;


            if (Math.abs(distance) < 50) {

                return;

            }


            if (distance < 0) {

                nextSlide();

            } else {

                previousSlide();

            }

        },
        { passive: true }
    );


    /* =====================================================
       START
    ===================================================== */

    showSlide(0);

    startAutoplay();

});