let inp = document.querySelector("input");
let cancel = document.querySelector(".cancel");
let searchIcon = document.querySelector(".fa-magnifying-glass");

inp.addEventListener("click",()=>{
   searchIcon.style.opacity = 1;
});

inp.addEventListener("keydown",()=>{
   cancel.style.opacity = 1;
});

cancel.addEventListener("click",()=>{
   inp.value = "";
});