// Toggle "Learn More" content on Home page
const learnBtn = document.getElementById("learnMoreBtn");
const moreText = document.getElementById("moreText");

if (learnBtn) {
  learnBtn.addEventListener("click", () => {
    moreText.classList.toggle("hidden");
  });
}

// Simple contact form validation
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent page reload

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name && email && message) {
      formMsg.textContent = "Message sent successfully!";
      formMsg.style.color = "green";
      contactForm.reset();
    } else {
      formMsg.textContent = "Please fill out all fields.";
      formMsg.style.color = "red";
    }
  });
}
