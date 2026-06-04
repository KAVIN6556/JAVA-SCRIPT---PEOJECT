
window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.display = "none";

});

// ======================
// MOBILE MENU
// ======================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("hidden");
    navMenu.classList.toggle("flex");

});

const buyButtons =
document.querySelectorAll(".buy-btn");

buyButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert("Product Added To Cart Successfully 🛒");

    });

});

const contactForm =
document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Message Sent Successfully ✅");

    contactForm.reset();

});

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document
        .querySelector(this.getAttribute("href"))
        .scrollIntoView({

            behavior: "smooth"

        });

    });

});

const navLinks =
document.querySelectorAll("#navMenu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {

            item.classList.remove(
                "text-cyan-400"
            );

        });

        link.classList.add(
            "text-cyan-400"
        );

    });

});

const heroImage =
document.querySelector(".hero-image");

heroImage.addEventListener("mouseenter", () => {

    heroImage.style.transform =
    "scale(1.05)";

});

heroImage.addEventListener("mouseleave", () => {

    heroImage.style.transform =
    "scale(1)";

});

const revealElements =
document.querySelectorAll(
    ".card, .product-card, .review-card"
);

const observer =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform =
            "translateY(0px)";

        }

    });

});

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
    "translateY(50px)";

    element.style.transition =
    "0.8s";

    observer.observe(element);

});

console.log(
"🚀 AADAI Fashion Store Loaded Successfully"
);