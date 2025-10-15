window.addEventListener("load", function() {
  const preloader = document.getElementById("preloader");
  preloader.classList.add("fade-out");
  setTimeout(() => {
    preloader.style.display = "none";
  }, 1000); // matches the CSS 1s fade duration
});
