document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const overlay = document.querySelector(".overlay");
    const closeMenu = document.querySelector(".close-menu");


    /* =========================
       BUKA MENU
    ========================= */

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.add("active");

            if (overlay) {
                overlay.classList.add("active");
            }

            document.body.classList.add("menu-open");

        });

    }


    /* =========================
       TUTUP MENU
    ========================= */

    function tutupMenu() {

        if (navMenu) {
            navMenu.classList.remove("active");
        }

        if (overlay) {
            overlay.classList.remove("active");
        }

        document.body.classList.remove("menu-open");

    }


    /* Tombol X */

    if (closeMenu) {

        closeMenu.addEventListener("click", function () {
            tutupMenu();
        });

    }


    /* Klik bagian luar menu */

    if (overlay) {

        overlay.addEventListener("click", function () {
            tutupMenu();
        });

    }


    /* Klik link menu */

    if (navMenu) {

        const links = navMenu.querySelectorAll("a");

        links.forEach(function (link) {

            link.addEventListener("click", function () {
                tutupMenu();
            });

        });

    }


    /* Tombol ESC */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            tutupMenu();
        }

    });

});