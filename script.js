/* دکمه منوی موبایل */

const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

menuButton.addEventListener("click", function() {

    mainNav.classList.toggle("open");

});


/* بستن منو بعد از انتخاب گزینه */

mainNav.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {
        mainNav.classList.remove("open");
    });

});


/* حالت شب و روز */

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "حالت روز";
    } else {
        themeButton.textContent = "حالت شب";
    }

});


/* دکمه بیشتر بدانید */

const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeButton.addEventListener("click", function() {

    welcomeMessage.textContent =
        "به شرکت طراحی سایت ما خوش آمدید!";

});


/* نمایش و مخفی کردن اطلاعات */

const infoButton = document.getElementById("infoButton");
const info = document.getElementById("info");

infoButton.addEventListener("click", function() {

    info.hidden = !info.hidden;

    if (info.hidden) {
        infoButton.textContent = "نمایش اطلاعات";
    } else {
        infoButton.textContent = "مخفی کردن اطلاعات";
    }

});


/* جست وجوی خدمات */

const serviceSearch = document.getElementById("serviceSearch");

const serviceCards = document.querySelectorAll(
    "#services .card"
);

serviceSearch.addEventListener("input", function() {

    const searchText = serviceSearch.value.toLowerCase();

    serviceCards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();

        if (cardText.includes(searchText)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });

});


/* فرم تماس */

const contactForm = document.getElementById("contactForm");
const formResult = document.getElementById("formResult");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (contactForm.checkValidity()) {

        formResult.textContent =
            "اطلاعات فرم با موفقیت بررسی شد!";

        contactForm.reset();

    }

});