const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");

reservationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const guestName = document.getElementById("guestName").value.trim();
    const guestDate = document.getElementById("guestDate").value;
    const guestTime = document.getElementById("guestTime").value;
    const guestCount = document.getElementById("guestCount").value;

    if (!guestName || !guestDate || !guestTime || !guestCount) {
        formMessage.textContent = "Please complete all fields.";
        return;
    }

    formMessage.textContent =
        "Thank you, " + guestName + "! Your demo reservation request is ready.";

    reservationForm.reset();
});
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 400) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});