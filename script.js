const exploreBtn = document.querySelector(".explore-btn");

exploreBtn.addEventListener("click", () => {

  document
  .getElementById("skills")
  .scrollIntoView({
    behavior: "smooth"
  });

});