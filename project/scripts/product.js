//Accessing local storage and setting inner text of the number of reviews placeholder tag
const showPosts = document.getElementById("n-posts");
let nPosts = Number(localStorage.getItem("nPosts")) || 0;

if(nPosts !== 0){
    showPosts.textContent = nPosts;
} else {
    showPosts.textContent = `This is your first post🌹!`
}
