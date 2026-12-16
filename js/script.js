document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you, " + document.getElementById("name").value + "! Your form has been submitted.");
    form.reset();
  });
  document.getElementById("alertBtn").addEventListener("click", () => {
    alert("Welcome to Fardeen's portfolio!");
  });
});
