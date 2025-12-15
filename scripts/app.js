// Wait until DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navbar = document.getElementById("navbar");
  const content = document.getElementById("content");

  // Toggle navbar and content shift
  hamburger.addEventListener("click", () => {
    navbar.classList.toggle("active");
    content.classList.toggle("shifted");

    // Toggle icon between hamburger ☰ and times ×
    if (navbar.classList.contains("active")) {
      hamburger.innerHTML = "&times;";
    } else {
      hamburger.innerHTML = "&#9776;";
    }
  });
});
