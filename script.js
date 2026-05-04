// MOBILE MENU TOGGLE
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", () => {
  if (nav.style.display === "flex") {
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
    nav.style.flexDirection = "column";
    nav.style.position = "absolute";
    nav.style.top = "60px";
    nav.style.right = "20px";
    nav.style.background = "#000";
    nav.style.padding = "20px";
    nav.style.border = "1px solid #222";
  }
});

// SMOOTH SCROLL FEEDBACK + FORM HANDLING
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent successfully! We will get back to you soon.");
  this.reset();
});
// MOBILE MENU TOGGLE
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});


// CLOSE MENU AFTER CLICK (MOBILE UX FIX)
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});


// SMOOTH SCROLL (BETTER NAVIGATION FEEL)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({
      behavior: "smooth"
    });
  });
});


// SCROLL ANIMATION (FADE-IN EFFECT)
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < triggerBottom) {
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }
  });
});


// INITIAL STATE FOR ANIMATION
sections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(50px)";
  section.style.transition = "all 0.6s ease";
});
<script>
const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!email || !message) {
    e.preventDefault();
    alert("Fill all fields");
    return;
  }

  if (!email.includes("@")) {
    e.preventDefault();
    alert("Enter a valid email");
  }
});
</script>