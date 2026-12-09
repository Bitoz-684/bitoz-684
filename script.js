
// GET THE THEME BUTTON
const themeButton = document.getElementById("theme-toggle");

// CHANGE BETWEEN DARK AND LIGHT MODE
themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light-theme");

    // CHANGE BUTTON TEXT
    if (document.body.classList.contains("light-theme")) {
        themeButton.textContent = "Dark Mode";
    } else {
        themeButton.textContent = "Light Mode";
    }

});


// GET THE CONTACT FORM
const contactForm = document.getElementById("contact-form");


// VALIDATE THE CONTACT FORM
contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // GET USER INPUT
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const feedback = document.getElementById("form-feedback");

    // CHECK EMPTY FIELDS
    if (name === "" || email === "" || message === "") {

        feedback.textContent = "Please fill in all fields.";
        feedback.style.color = "red";

        return;
    }

    // CHECK EMAIL FORMAT
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        feedback.textContent = "Please enter a valid email address.";
        feedback.style.color = "red";

        return;
    }

    // DISPLAY SUCCESS MESSAGE
    feedback.textContent = "Your form has been validated successfully!";
    feedback.style.color = "#10b981";

    // CLEAR THE FORM
    contactForm.reset();

});
