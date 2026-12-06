/* ========================================
   ALFANSAY - HEADER
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const headerContainer = document.getElementById("site-header");

    if (!headerContainer) return;

    headerContainer.innerHTML = `
        <header class="site-header">
            <div class="container header-inner">

                <a href="https://alfansay.com/" class="logo" aria-label="Alfansay Home">
                    <img src="images/logo.webp" alt="Alfansay Logo">
                </a>

                <button class="menu-toggle"
                        id="menu-toggle"
                        aria-label="Toggle navigation"
                        aria-expanded="false"
                        aria-controls="main-navigation">
                    ☰
                </button>

                <nav class="nav-menu" id="main-navigation">

                    <a href="index.html" class="nav-link">Alfansay Media and Broadcasting</a>

                    <a href="services.html" class="nav-link">Services</a>

                    <a href="programmes.html" class="nav-link">Programmes</a>

                    <a href="platforms.html" class="nav-link">Our Platforms</a>

                    <a href="about.html" class="nav-link">About Us</a>

                    <a href="contact.html" class="nav-link nav-contact">
                        Contact Us
                    </a>

                </nav>

            </div>
        </header>
    `;

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("main-navigation");

    // Mobile menu toggle
    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen ? "&times;" : "☰";

    });

    // Close mobile menu after selecting a link
    navigation.querySelectorAll(".nav-link").forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = "☰";

        });

    });

});

