const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if(window.scrollY > 50){
        header.classList.add("scrolled");
    }else{
        header.classList.remove("scrolled");
    }

});

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach((item) => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

const counters = document.querySelectorAll(".counter");

const startCounters = () => {

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        let current = 0;

        const increment = target / 100;

        const updateCounter = () => {

            if(current < target){

                current += increment;

                counter.textContent = Math.ceil(current);

                requestAnimationFrame(updateCounter);

            }else{

                counter.textContent = target.toLocaleString() + "+";

            }

        };

        updateCounter();

    });

};

const statsSection = document.querySelector(".stats");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            startCounters();

            observer.disconnect();

        }

    });

});

observer.observe(statsSection);

const sections = document.querySelectorAll("section[id]");
const navLinksItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if(window.scrollY >= sectionTop){
            currentSection = section.getAttribute("id");
        }

    });

    navLinksItems.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === `#${currentSection}`){
            link.classList.add("active");
        }

    });

});