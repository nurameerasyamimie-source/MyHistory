
/* =========================================
   IMD318 PERSONAL WEBSITE
   JAVASCRIPT FUNCTIONS
   ========================================= */


/* 1. DIGITAL CLOCK */

function updateClock() {

    const clock = document.getElementById("clock");

    if (!clock) {
        return;
    }

    const now = new Date();

    const time = now.toLocaleTimeString("en-MY", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kuala_Lumpur"
    });

    clock.textContent = time;
}

document.addEventListener("DOMContentLoaded", function () {

    updateClock();

    setInterval(updateClock, 1000);


    /* 2. IMAGE AND VIDEO SLIDER */

    const sliders = document.querySelectorAll(".image-slider");

    sliders.forEach(function (slider) {

        const images = slider.querySelectorAll(
            ".slider-images img, .slider-images video"
        );

        const previousButton = slider.querySelector(".prev");
        const nextButton = slider.querySelector(".next");
        const dotsContainer = slider.querySelector(".slider-dots");

        if (images.length === 0) {
            return;
        }

        let currentIndex = 0;


        /* CREATE DOT INDICATORS */

        if (dotsContainer) {

            dotsContainer.innerHTML = "";

            images.forEach(function (image, index) {

                const dot = document.createElement("button");

                dot.type = "button";
                dot.setAttribute("aria-label", "Go to slide " + (index + 1));

                dot.addEventListener("click", function () {
                    showSlide(index);
                });

                dotsContainer.appendChild(dot);

            });

        }


        /* DISPLAY SELECTED SLIDE */

        function showSlide(index) {

            if (index < 0) {
                index = images.length - 1;
            }

            if (index >= images.length) {
                index = 0;
            }

            currentIndex = index;


            images.forEach(function (image, i) {

                image.classList.remove("active");

                if (image.tagName === "VIDEO") {
                    image.pause();
                    image.currentTime = 0;
                }

                if (i === currentIndex) {
                    image.classList.add("active");
                }

            });


            /* UPDATE DOTS */

            if (dotsContainer) {

                const dots = dotsContainer.querySelectorAll("button");

                dots.forEach(function (dot, i) {

                    dot.classList.toggle("active", i === currentIndex);

                });

            }

        }


        /* PREVIOUS BUTTON */

        if (previousButton) {

            previousButton.addEventListener("click", function () {

                showSlide(currentIndex - 1);

            });

        }


        /* NEXT BUTTON */

        if (nextButton) {

            nextButton.addEventListener("click", function () {

                showSlide(currentIndex + 1);

            });

        }


        /* INITIAL SLIDE */

        showSlide(0);

    });

});
