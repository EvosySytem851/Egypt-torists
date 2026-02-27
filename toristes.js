function openPlace(card){
  const popup = document.getElementById("popup");

  document.getElementById("popupImg").src = card.dataset.image;
  document.getElementById("popupTitle").innerText = card.dataset.title;
  document.getElementById("popupDesc").innerText = card.dataset.description;
  document.getElementById("popupMap").src = card.dataset.map;
  document.getElementById("popupLocation").href = card.dataset.location;

  popup.classList.add("active");
}

function closePlace(){
  document.getElementById("popup").classList.remove("active");
}

// اغلاق لما تدوس بره الـ popup
window.addEventListener("click", function(e){
  const popup = document.getElementById("popup");
  const content = document.querySelector(".popup-content");

  if(e.target === popup){
    closePlace();
  }
});