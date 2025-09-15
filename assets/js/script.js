// DOM Elements
const mobileToggle = document.getElementById("mobileToggle");
const sidebar = document.getElementById("sidebar");
const mobileOverlay = document.getElementById("mobileOverlay");
const themeToggle = document.getElementById("themeToggle");
const progressFill = document.querySelectorAll(".progress-fill");
const progressText = document.querySelector(".progress-text");

// Mobile Menu Toggle
mobileToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  mobileOverlay.classList.toggle("active");
});

// Close sidebar when clicking on overlay
mobileOverlay.addEventListener("click", () => {
  sidebar.classList.remove("active");
  mobileOverlay.classList.remove("active");
});

// Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Update icon based on theme
  const icon = themeToggle.querySelector("i");
  if (document.body.classList.contains("dark-mode")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});

// Initialize progress rings
function initProgressRings() {
  const progressRings = document.querySelectorAll(".progress-ring");

  progressRings.forEach((ring) => {
    const circle = ring.querySelector(".progress-fill");
    const text = ring.querySelector(".progress-text");
    const progress = parseInt(text.textContent);

    // Calculate the stroke-dashoffset based on progress
    const radius = circle.getAttribute("r");
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    circle.style.strokeDashoffset = offset;
  });
}

// Initialize project progress bars
function initProjectProgress() {
  const projectProgressBars = document.querySelectorAll(
    ".project-card .progress-fill"
  );

  projectProgressBars.forEach((bar) => {
    const progress = bar.style.width;
    bar.style.width = "0";

    // Animate progress bars after a short delay
    setTimeout(() => {
      bar.style.transition = "width 1s ease-in-out";
      bar.style.width = progress;
    }, 300);
  });
}

// Initialize the dashboard
function initDashboard() {
  initProgressRings();
  initProjectProgress();
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", initDashboard);
