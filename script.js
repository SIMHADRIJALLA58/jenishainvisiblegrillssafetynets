AOS.init({
        duration: 900,
        once: true,
        offset: 80,
        easing: 'ease-out-cubic'
    });




document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".bg-hero-slide");
    const progressItems = document.querySelectorAll(".bg-progress-item");

    const nextBtn = document.querySelector(".bg-next");
    const prevBtn = document.querySelector(".bg-prev");

    let currentSlide = 0;
    let autoSlide;

    const slideDuration = 3000;


    /* =========================
       SHOW SLIDE
    ========================= */

    function showSlide(index) {

        // Remove active from all slides
        slides.forEach(function (slide) {
            slide.classList.remove("active");
        });

        // Remove active from progress bars
        progressItems.forEach(function (item) {
            item.classList.remove("active");
        });


        // Add active to current slide
        slides[index].classList.add("active");

        // Add active to current progress
        if (progressItems[index]) {
            progressItems[index].classList.add("active");
        }

        currentSlide = index;
    }


    /* =========================
       NEXT SLIDE
    ========================= */

    function nextSlide() {

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);
    }


    /* =========================
       PREVIOUS SLIDE
    ========================= */

    function previousSlide() {

        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        showSlide(currentSlide);
    }


    /* =========================
       START AUTO SLIDER
    ========================= */

    function startAutoSlider() {

        clearInterval(autoSlide);

        autoSlide = setInterval(function () {
            nextSlide();
        }, slideDuration);
    }


    /* =========================
       NEXT BUTTON
    ========================= */

    if (nextBtn) {

        nextBtn.addEventListener("click", function () {

            nextSlide();
            startAutoSlider();

        });

    }


    /* =========================
       PREVIOUS BUTTON
    ========================= */

    if (prevBtn) {

        prevBtn.addEventListener("click", function () {

            previousSlide();
            startAutoSlider();

        });

    }


    /* =========================
       INITIAL SLIDE
    ========================= */

    showSlide(0);

    startAutoSlider();


    /* =========================
       MOBILE SWIPE
    ========================= */

    const hero =
        document.querySelector(".premium-bg-hero");

    let touchStartX = 0;
    let touchEndX = 0;


    if (hero) {

        hero.addEventListener("touchstart", function (e) {

            touchStartX =
                e.changedTouches[0].screenX;

        }, { passive: true });


        hero.addEventListener("touchend", function (e) {

            touchEndX =
                e.changedTouches[0].screenX;

            const swipeDistance =
                touchStartX - touchEndX;


            if (swipeDistance > 50) {

                // Swipe left
                nextSlide();
                startAutoSlider();

            }
            else if (swipeDistance < -50) {

                // Swipe right
                previousSlide();
                startAutoSlider();

            }

        }, { passive: true });

    }

});



/* =========================================
   WHATSAPP ENQUIRY FORM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const enquiryForm = document.getElementById("waEnquiryForm");

    if (!enquiryForm) return;

    enquiryForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("waName").value.trim();

        const phone = document.getElementById("waPhone").value.trim();

        const service = document.getElementById("waService").value;

        const location = document.getElementById("waLocation").value.trim();

        const requirements = document.getElementById("waMessage").value.trim();

        if (!name || !phone || !service || !location) {

            alert("Please fill in all required fields.");

            return;
        }

        if (!/^[6-9][0-9]{9}$/.test(phone)) {

            alert("Please enter a valid 10-digit mobile number.");

            return;
        }

        /* YOUR BUSINESS WHATSAPP NUMBER */

        const whatsappNumber = "918114380254";

        /* WHATSAPP MESSAGE */

        const message =
            "*NEW WEBSITE ENQUIRY*\n\n" +

            "Hello, I would like to request a quotation.\n\n" +

            "*Customer Name:* " + name + "\n" +

            "*Mobile Number:* " + phone + "\n" +

            "*Required Service:* " + service + "\n" +

            "*Location:* " + location + "\n" +

            "*Requirements:* " +
            (requirements || "Not specified") + "\n\n" +

            "Please contact me with more details.\n\n" +

            "Thank you!";

        /* REDIRECT TO WHATSAPP */

        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(message);

        window.location.href = whatsappURL;

    });

});