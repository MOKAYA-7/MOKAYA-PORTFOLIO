const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Dark is the default navy-and-lime theme.
// Light restores the previous purple, pink, blue, and orange theme.
const savedTheme = localStorage.getItem("theme") || "dark";

if (savedTheme === "light") {
  body.classList.add("light-mode");
  themeToggle.textContent = "🌙";
  themeToggle.setAttribute("aria-label", "Switch to Dark Mode");
} else {
  themeToggle.textContent = "☀️";
  themeToggle.setAttribute("aria-label", "Switch to Day Mode");
}

themeToggle.addEventListener("click", () => {
  const isLight = body.classList.toggle("light-mode");
  themeToggle.textContent = isLight ? "🌙" : "☀️";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to Dark Mode" : "Switch to Day Mode");
  localStorage.setItem("theme", isLight ? "light" : "dark");
});