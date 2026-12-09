
// Toggling mobile view class on the hamburger menu
const hamMenu = document.querySelector("#menu-icon");
const mainNav = document.querySelector(".navigation");

hamMenu.addEventListener("click", ()=>{
    mainNav.classList.toggle("open");
    hamMenu.classList.toggle("open");
});

  
