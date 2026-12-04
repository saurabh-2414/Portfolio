// ==========================================
// SAURABH PORTFOLIO - JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            // Add/remove "open" class
            const isOpen = navMenu.classList.toggle("open");

            // Change menu icon
            if (isOpen) {
                menuToggle.innerHTML =
                    '<i class="fas fa-times"></i>';

                menuToggle.setAttribute(
                    "aria-expanded",
                    "true"
                );

            } else {
                menuToggle.innerHTML =
                    '<i class="fas fa-bars"></i>';

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }
        });


        // Close menu when a navigation link is clicked
        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                if (window.innerWidth <= 768) {

                    navMenu.classList.remove("open");

                    menuToggle.innerHTML =
                        '<i class="fas fa-bars"></i>';

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }
            });
        });
    }


    // ==========================================
    // ACTIVE NAVIGATION LINK
    // ==========================================

    const sections =
        document.querySelectorAll("section[id]");

    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop =
                section.offsetTop - 150;

            const sectionBottom =
                sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection =
                    section.getAttribute("id");
            }
        });


        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + currentSection
            ) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener(
        "scroll",
        updateActiveLink
    );

    updateActiveLink();


    // ==========================================
    // BACK TO TOP BUTTON
    // ==========================================

    const backToTop =
        document.getElementById("back-to-top");

    if (backToTop) {

        // Hide initially
        backToTop.style.display = "none";


        // Show button after scrolling
        window.addEventListener(
            "scroll",
            function () {

                if (window.scrollY > 400) {

                    backToTop.style.display =
                        "flex";

                } else {

                    backToTop.style.display =
                        "none";
                }
            }
        );


        // Scroll to top
        backToTop.addEventListener(
            "click",
            function () {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }
        );
    }


    // ==========================================
    // EMAILJS CONTACT FORM
    // ==========================================

    const contactForm =
        document.getElementById("contact-form");

    if (
        contactForm &&
        typeof emailjs !== "undefined"
    ) {

        // EmailJS Public Key
        emailjs.init({
            publicKey: "177oKMKXDIdTlHWVQ"
        });


        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const button =
                    document.getElementById(
                        "submit-button"
                    );

                const buttonText =
                    button.querySelector("span");


                // Disable button
                button.disabled = true;

                buttonText.textContent =
                    "Sending...";


                // Send form
                emailjs.sendForm(
                    "service_v9tj41t",
                    "template_y8twiuh",
                    contactForm
                )

                .then(function () {

                    alert(
                        "Message sent successfully!"
                    );

                    // Clear form
                    contactForm.reset();

                })

                .catch(function (error) {

                    console.error(
                        "EmailJS Error:",
                        error
                    );

                    alert(
                        "Message could not be sent. Please try again."
                    );

                })

                .finally(function () {

                    // Enable button again
                    button.disabled = false;

                    buttonText.textContent =
                        "Send Message";
                });
            }
        );

    } else if (contactForm) {

        console.error(
            "EmailJS library was not loaded."
        );
    }


    // ==========================================
    // RESIZE HANDLER
    // ==========================================

    window.addEventListener(
        "resize",
        function () {

            if (window.innerWidth > 768) {

                if (navMenu) {
                    navMenu.classList.remove("open");
                }

                if (menuToggle) {

                    menuToggle.innerHTML =
                        '<i class="fas fa-bars"></i>';

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }
            }
        }
    );

});

