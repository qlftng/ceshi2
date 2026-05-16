document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("footerYear").textContent = new Date().getFullYear();

document.getElementById("learnMore").addEventListener("click", function () {
  document.getElementById("features").scrollIntoView({ behavior: "smooth" });
});
