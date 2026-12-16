
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {

    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MENU WHEN A LINK IS CLICKED

const navLinks = document.querySelectorAll(".navigation a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // CHECK EMPTY FIELDS

    if (name === "" || email === "" || message === "") {

        formMessage.textContent =
            "Пожалуйста, заполните все поля.";

        formMessage.style.color = "#ff5555";

        return;

    }


    // VALIDATE EMAIL

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Введите корректный адрес электронной почты.";

        formMessage.style.color = "#ff5555";

        return;

    }


    // SUCCESS MESSAGE

    formMessage.textContent =
        "Спасибо, " + name +
        "! Ваша заявка успешно проверена.";

    formMessage.style.color = "#c5a15a";


    // RESET FORM

    contactForm.reset();

});
