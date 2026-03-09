/* ===============================
   🚀 MISSION CONTROL PRO - SCRIPT
================================= */

// ===============================
// 🔐 LOGIN SYSTEM
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = this[0].value;
    const password = this[1].value;

    if (username === "admin" && password === "1234") {
      localStorage.setItem("loggedIn", "true");
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid Credentials 🚫");
    }
  });
}

// Protect Dashboard
if (window.location.pathname.includes("dashboard.html")) {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "index.html";
  }
}

// Logout
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

// ===============================
// 📡 TELEMETRY SIMULATION
// ===============================

function simulateTelemetry() {
  const altitudeEl = document.getElementById("altitude");
  const speedEl = document.getElementById("speed");
  const fuelEl = document.getElementById("fuel");

  if (!altitudeEl) return;

  setInterval(() => {
    altitudeEl.textContent = (400 + Math.random() * 10).toFixed(2);
    speedEl.textContent = (7.5 + Math.random()).toFixed(2);
    fuelEl.textContent = (50 + Math.random() * 50).toFixed(0);
  }, 2000);
}

// ===============================
// 🌍 REAL SATELLITE DATA (ISS API)
// ===============================

async function fetchSatellite() {
  try {
    const res = await fetch("http://api.open-notify.org/iss-now.json");
    const data = await res.json();

    document.getElementById("lat").textContent =
      data.iss_position.latitude;

    document.getElementById("lon").textContent =
      data.iss_position.longitude;

  } catch (error) {
    alert("Failed to fetch satellite data ⚠");
  }
}

// ===============================
// 🧠 AI MISSION PREDICTION
// ===============================

function predictMission() {
  const predictions = [
    "Mission trajectory stable ✅",
    "Minor turbulence detected ⚠",
    "Fuel efficiency optimal 🔥",
    "Weather conditions favorable 🌤",
    "Solar interference possible ☀",
  ];

  const random =
    predictions[Math.floor(Math.random() * predictions.length)];

  document.getElementById("prediction").textContent = random;
}