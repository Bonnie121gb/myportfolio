// 1. Typing Role Animation in Hero
const roles = [
  "Tech Enthusiast",
  "Web Developer",
  "IT Student at KyU",
  "Problem Solver",
];

const typedRoleEl = document.getElementById("typedRole");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
    typedRoleEl.textContent = currentRole.substring(0, charIndex);
  } else {
    charIndex++;
    typedRoleEl.textContent = currentRole.substring(0, charIndex);
  }

  let delay = isDeleting ? 55 : 105;

  if (!isDeleting && charIndex === currentRole.length) {
    delay = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  setTimeout(typeRole, delay);
}

typeRole();

// 2. Active Navigation Link on Scroll
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentId = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) {
      currentId = sec.getAttribute("id");
    }
  });

  navAnchors.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentId}`) {
      link.classList.add("active");
    }
  });
});

// 3. Contact Form Handling
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const subject = document.getElementById("senderSubject").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  if (!name || !email || !subject || !message) {
    formFeedback.textContent = "Please fill in all fields before sending.";
    formFeedback.style.color = "#f87171";
    formFeedback.classList.remove("hidden");
    return;
  }

  formFeedback.textContent = `Thank you, ${name}! Your message has been received (bonifacecheruiyot121@gmail.com).`;
  formFeedback.style.color = "#6ee7b7";
  formFeedback.classList.remove("hidden");
  contactForm.reset();
});

// 4. Scroll-to-Top Button
const scrollTopBtn = document.getElementById("scrollTopBtn");
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
