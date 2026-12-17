const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", mainNav.classList.contains("open"));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => mainNav.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

const dateInput = document.getElementById("appointmentDate");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
dateInput.min = localToday;

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const toast = document.getElementById("toast");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }

  const data = new FormData(bookingForm);
  const reference = "MC" + Math.floor(100000 + Math.random() * 900000);
  formMessage.textContent = `Demo request prepared. Reference: ${reference}. No information was sent.`;
  toast.textContent = "Appointment demo request completed!";
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3500);
  bookingForm.reset();
  dateInput.min = localToday;
});