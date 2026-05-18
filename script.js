function toggleContent(id){

  const element = document.getElementById(id);

  if(element.style.display === "block"){
    element.style.display = "none";
  } else {
    element.style.display = "block";
  }

}

function scrollSection(sectionId){

  document.getElementById(sectionId).scrollIntoView({
    behavior:"smooth"
  });

}

function showMessage(){

  alert("Obrigado pelo interesse em doar sangue ❤️");

}