// Add the school's phone number below in international format, digits only.
// Example for India: 919876543210
const SCHOOL_PHONE = "";

const callLink = document.getElementById("call-link");
const whatsappLink = document.getElementById("whatsapp-link");

if (SCHOOL_PHONE) {
  callLink.href = `tel:+${SCHOOL_PHONE}`;
  whatsappLink.href = `https://wa.me/${SCHOOL_PHONE}?text=${encodeURIComponent("Hello Singh Driving School, I would like to enquire about driving lessons.")}`;
  document.querySelector(".edit-note").textContent = "We look forward to hearing from you.";
} else {
  callLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Please add the school's phone number in script.js first.");
  });
  whatsappLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Please add the school's phone number in script.js first.");
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
