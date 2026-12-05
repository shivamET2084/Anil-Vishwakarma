
/* =================================
   ANIL VISHWAKARMA WEBSITE
================================= */

// BUSINESS DETAILS

const phoneNumber = "919844637057";

const whatsappMessage =
    "Hello Anil Vishwakarma, I found your website and I am interested in your carpentry services. I would like to discuss my project.";


// WHATSAPP SETUP

const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

const whatsappButton =
    document.getElementById("whatsappBtn");

const floatingWhatsapp =
    document.getElementById("floatingWhatsapp");

if (whatsappButton) {
    whatsappButton.href = whatsappURL;
    whatsappButton.target = "_blank";
    whatsappButton.rel = "noopener noreferrer";
}

if (floatingWhatsapp) {
    floatingWhatsapp.href = whatsappURL;
    floatingWhatsapp.target = "_blank";
    floatingWhatsapp.rel = "noopener noreferrer";
}


// MOBILE NAVIGATION

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen =
            navLinks.classList.contains("active");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

        menuToggle.textContent =
            isOpen ? "✕" : "☰";

    });


    // CLOSE MENU AFTER CLICKING A LINK

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(link => {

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


// CONSOLE MESSAGE

console.log(
    "Anil Vishwakarma Carpentry & Contractors Website Loaded Successfully!"
);
