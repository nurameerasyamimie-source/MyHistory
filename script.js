

/* DIGITAL CLOCK */

function updateClock() {

    const clock = document.getElementById("clock");

    if (clock) {

        const now = new Date();

        let hours = String(now.getHours()).padStart(2, "0");
        let minutes = String(now.getMinutes()).padStart(2, "0");
        let seconds = String(now.getSeconds()).padStart(2, "0");

        clock.textContent = hours + ":" + minutes + ":" + seconds;

    }

}

updateClock();

setInterval(updateClock, 1000);


/* EXPERIENCE IMAGE SLIDER */

const sliders = document.querySelectorAll(".image-slider");

sliders.forEach(function(slider) {

    const images = slider.querySelectorAll(".slider-images img");

    const prevBtn = slider.querySelector(".prev");
    const nextBtn = slider.querySelector(".next");
    const dotsContainer = slider.querySelector(".slider-dots");

    let currentIndex = 0;

    // Create dots
    images.forEach(function(image, index) {

        const dot = document.createElement("button");

        dot.setAttribute("aria-label", "View image " + (index + 1));

        dot.addEventListener("click", function() {
            showImage(index);
        });

        dotsContainer.appendChild(dot);

    });

    const dots = dotsContainer.querySelectorAll("button");

    // Display selected image
    function showImage(index) {

        currentIndex = index;

        images.forEach(function(image, i) {

            image.classList.toggle("active", i === currentIndex);

        });

        dots.forEach(function(dot, i) {

            dot.classList.toggle("active", i === currentIndex);

        });

    }

    // Previous image
    prevBtn.addEventListener("click", function() {

        let newIndex = currentIndex - 1;

        if (newIndex < 0) {
            newIndex = images.length - 1;
        }

        showImage(newIndex);

    });

    // Next image
    nextBtn.addEventListener("click", function() {

        let newIndex = currentIndex + 1;

        if (newIndex >= images.length) {
            newIndex = 0;
        }

        showImage(newIndex);

    });

    // Show first image
    if (images.length > 0) {
        showImage(0);
    }

});
