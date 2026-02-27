function scrollToSection(id){
  document.getElementById(id).scrollIntoView({
    behavior:"smooth"
  });
}
function goToPlaces(){
  window.location.href = "Torists.html";
}
let newBtn = document.getElementById("newBtn");

window.addEventListener("scroll", function(){
  if(window.scrollY > 100){
    newBtn.classList.add("move");
  } else {
    newBtn.classList.remove("move");
  }
});