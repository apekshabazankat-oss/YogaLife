// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// TESTIMONIAL SLIDER

const slides = document.querySelectorAll(".testimonial-slide");

if (slides.length > 0) {

    let currentSlide = 0;

    function showSlide(index) {

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        slides[index].classList.add("active");
    }

    function nextSlide() {

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);
    }

    setInterval(nextSlide, 5000);
}


// SCROLL ANIMATION
const cards = document.querySelectorAll(
  ".feature-card, .class-card, .blog-card, .counter-box"
);

window.addEventListener("scroll", () => {

  cards.forEach(card => {

    const cardTop = card.getBoundingClientRect().top;

    if(cardTop < window.innerHeight - 100){
      card.classList.add("show");
    }

  });

});



// DARK MODE

const darkBtn = document.createElement("button");

darkBtn.innerText = "🌙";

darkBtn.style.position = "fixed";
darkBtn.style.bottom = "20px";
darkBtn.style.right = "20px";
darkBtn.style.width = "55px";
darkBtn.style.height = "55px";
darkBtn.style.border = "none";
darkBtn.style.borderRadius = "50%";
darkBtn.style.cursor = "pointer";
darkBtn.style.fontSize = "20px";
darkBtn.style.background = "#7b4dff";
darkBtn.style.color = "white";
darkBtn.style.zIndex = "999";

document.body.appendChild(darkBtn);


darkBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

});

// COUNTER

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

  counter.innerText = "0";

  const update = () => {

    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;

    const inc = target / 100;

    if(current < target){
      counter.innerText = Math.ceil(current + inc);
      setTimeout(update, 20);
    } else {
      counter.innerText = target;
    }

  };

  update();
});


// BUTTON SCROLL

function scrollDown(){
  window.scrollTo({
    top:600,
    behavior:"smooth"
  });
}

document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    document.getElementById("successMsg").innerHTML =
    "✅ Message Sent Successfully!";
});