function toggleTheme() {
    document.body.classList.toggle("dark");
}

// document.getElementById("contactForm").addEventListener("submit", function (e) {
//     e.preventDefault();
//     alert("Thank you! Your message has been sent successfully 😊");
//     this.reset();
// });

window.addEventListener("load", () => {
    const domain = document.querySelector(".home-domain");
    const letters = domain.textContent.split("");
    domain.textContent = "";
    letters.forEach((letter, i) => {
        const span = document.createElement("span");
        span.textContent = letter;
        span.style.animation = `slideIn 0.5s forwards`;
        span.style.animationDelay = `${i * 0.05 + 0.6}s`;
        domain.appendChild(span);
    });
});

/* Navbar Toggle */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

/* Close menu on link click (mobile) */
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
        name: this.name.value,
        email: this.email.value,
        message: this.message.value
    };

    fetch("http://localhost:3000/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {
        if (result.success) {
            alert("Message sent successfully ✅");
            this.reset();
        } else {
            alert("Error sending message ❌");
        }
    });
});
