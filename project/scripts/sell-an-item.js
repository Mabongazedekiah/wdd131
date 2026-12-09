const form = document.querySelector("#s-form");
form.addEventListener("submit" , ()=> {
    let nPosts = Number(localStorage.getItem("nPosts")) || 0;
    nPosts++;
    localStorage.setItem("nPosts", nPosts);
    form.reset();
});