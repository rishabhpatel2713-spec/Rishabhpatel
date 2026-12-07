// 1. Royal Curtain Opening Logic
const curtainOverlay = document.getElementById("curtain-overlay");
const curtainSeal = document.getElementById("curtain-seal");

function openCurtains() {
  if (!curtainOverlay.classList.contains("opened")) {
    curtainOverlay.classList.add("opened");
    // Remove from DOM after animation finishes so it never blocks clicks
    setTimeout(() => {
      curtainOverlay.style.display = "none";
    }, 1700);
  }
}

// Open automatically 800ms after window loads, or immediately when user taps the seal
window.addEventListener("load", () => {
  setTimeout(openCurtains, 800);
});
curtainSeal.addEventListener("click", openCurtains);
curtainOverlay.addEventListener("click", openCurtains);

// 2. Live Countdown Timer (December 13, 2026 at 9:00 AM)
const eventDate = new Date(2026, 11, 13, 9, 0, 0).getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance < 0) {
    clearInterval(timer);
    document.getElementById("countdown").innerHTML = "<h3>The Royal Celebration Has Begun!</h3>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = String(days).padStart(2, '0');
  document.getElementById("hours").innerText = String(hours).padStart(2, '0');
  document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
  document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}

updateCountdown();
const timer = setInterval(updateCountdown, 1000);

// 3. Interactive Direction Window (Modal) Logic
const directionModal = document.getElementById("direction-modal");
const openBtn = document.getElementById("open-directions-btn");
const navDirBtn = document.getElementById("nav-dir-btn");
const closeBtn = document.getElementById("close-modal");
const launchGmapsBtn = document.getElementById("launch-gmaps-btn");

function openDirectionWindow() {
  directionModal.classList.remove("hidden");
}

function closeDirectionWindow() {
  directionModal.classList.add("hidden");
}

openBtn.addEventListener("click", openDirectionWindow);
navDirBtn.addEventListener("click", openDirectionWindow);
closeBtn.addEventListener("click", closeDirectionWindow);

// Close window if user clicks outside the box
window.addEventListener("click", (event) => {
  if (event.target === directionModal) {
    closeDirectionWindow();
  }
});

// 4. Direct Google Maps Navigation (Opens Directions to Venue)
launchGmapsBtn.addEventListener("click", () => {
  const lat = "23.5080376";
  const lng = "76.0754501";
  // Official Google Maps Directions URL
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
  window.open(mapsUrl, "_blank", "noopener,noreferrer");
});
