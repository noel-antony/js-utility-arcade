const slides = document.querySelectorAll(".slide");
const len = slides.length;
const dotsContainer = document.getElementById("dotsContainer");
let dots = [];
let slideIdx = 0;
let intervalID = null;

initializeSlider();

function initializeSlider() {
    if (len > 0) {
        slides[slideIdx].classList.add("display-slide");
        for (let i = 0; i < slides.length; i++) {
            const dot = document.createElement("span");
            dot.classList.add("dot");

            if (i == 0)
                dot.classList.add("active-dot");

            dot.addEventListener("click", () => {
                clearInterval(intervalID);
                slideIdx = i;
                showSlide();
                intervalID = setInterval(nextSlide, 5000);
            });
            dotsContainer.append(dot);
            dots.push(dot);
        }

        intervalID = setInterval(nextSlide, 5000);
    }
}

function showSlide() {
    slides.forEach(element => element.classList.remove("display-slide"));
    dots.forEach(dot => dot.classList.remove("active-dot"));
    slides[slideIdx].classList.add("display-slide");
    dots[slideIdx].classList.add("active-dot");
}

function prevSlide() {
    clearInterval(intervalID);
    slideIdx = (slideIdx + slides.length - 1) % slides.length;
    showSlide();
    intervalID = setInterval(prevSlide, 5000); 
}

function nextSlide() {
    clearInterval(intervalID);
    slideIdx = (slideIdx + 1) % slides.length;
    showSlide();
    intervalID = setInterval(nextSlide, 5000);
}