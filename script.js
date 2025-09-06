// Temporary counter for testing
document.addEventListener("DOMContentLoaded", function () {
  let counter = localStorage.getItem("visitorCount") || 1;
  document.getElementById("visitor-count").textContent = counter;
  localStorage.setItem("visitorCount", ++counter);
});
