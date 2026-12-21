/* =====================================
   PORTFOLIO JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {
    
        /* SCROLL PROGRESS BAR */

    const progressBar = document.getElementById("scrollProgressBar");

    window.addEventListener("scroll", () => {

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = (scrollTop / documentHeight) * 100;

        if (progressBar) {
            progressBar.style.width = progress + "%";
        }

    });

    /* SMOOTH NAVIGATION */

    const navLinks = document.querySelectorAll(
        '.navigation a[href^="#"]'
    );

    navLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                this.getAttribute("href")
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


    /* HERO ENTRANCE ANIMATION */

    
    const intro = document.querySelector(".intro-content");
    const navigation = document.querySelector(".navigation");
    const profile = document.querySelector(".profile-container");

    setTimeout(() => {
        
        intro?.classList.add("show");
        navigation?.classList.add("show");
        profile?.classList.add("show");
    }, 200);


    /* SCROLL REVEAL */

    const sections = document.querySelectorAll(".content-section");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    }, {
        threshold: 0.15
    });

    sections.forEach(section => {
        observer.observe(section);
    });
    /* CERTIFICATE NUMBER COUNTER */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);

        const duration = 1500;
        const start = performance.now();

        function updateCounter(now) {

            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            counter.textContent = Math.floor(eased * target);

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        }

        requestAnimationFrame(updateCounter);
        observer.unobserve(counter);

    });

}, {
    threshold: 0.6
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});


    /* ACTIVE NAVIGATION */

    window.addEventListener("scroll", () => {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop;

            if (window.scrollY >= sectionTop - 200) {

                currentSection = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {

                link.classList.add("active");

            }

        });

    });

});
/* =====================================
   EMAILJS CONFIGURATION
===================================== */

// Initialize EmailJS

(function () {

    emailjs.init({
        publicKey: "t-FSzw__obejnauXg"
    });

})();


/* =====================================
   CONTACT FORM SUBMISSION
===================================== */

const contactForm = document.getElementById("contactForm");

const sendButton = document.getElementById("sendButton");

const formStatus = document.getElementById("formStatus");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        sendButton.disabled = true;

        sendButton.innerHTML = `
            SENDING...
            <i class="fa-solid fa-spinner fa-spin"></i>
        `;

        formStatus.textContent = "";

        emailjs.sendForm(
            "service_kycgtpp",
            "template_axutlre",
            this
        )

        .then(() => {

            formStatus.textContent =
                "Message sent successfully! Thank you for contacting me.";

            formStatus.style.color = "#198754";

            contactForm.reset();

        })

        .catch((error) => {

            console.error("EmailJS Error:", error);

            formStatus.textContent =
                "Message could not be sent. Please try again.";

            formStatus.style.color = "#dc3545";

        })

        .finally(() => {

            sendButton.disabled = false;

            sendButton.innerHTML = `
                SEND MESSAGE
                <i class="fa-solid fa-paper-plane"></i>
            `;

        });

    });

}
/* =====================================
   PREMIUM PAGE LOADER
===================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("pageLoader");

    if (loader) {

        setTimeout(() => {

            loader.classList.add("loader-hidden");

            setTimeout(() => {
                loader.style.display = "none";
            }, 800);

        }, 1200);

    }

});