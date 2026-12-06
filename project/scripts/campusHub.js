document.getElementById("current-year").textContent = new Date().getFullYear();
document.getElementById("lastmodified").textContent = `Last modified: ${document.lastModified}`;
// Toggling mobile view class on the hamburger menu
const hamMenu = document.querySelector("#menu-icon");
const mainNav = document.querySelector(".navigation");

hamMenu.addEventListener("click", ()=>{
    mainNav.classList.toggle("open");
    hamMenu.classList.toggle("open");
});

// Tracking number of posts made by user
const form = document.getElementById("s-form");
form.addEventListener("submit", ()=> {
    let nPosts = Number(localStorage.getItem("nPosts")) || 0;
    nPosts++;
    localStorage.setItem("nPosts", nPosts);
});

