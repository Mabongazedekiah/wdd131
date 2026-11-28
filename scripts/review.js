// local storage on form

const review = document.querySelector("#reviews");
// Accessing local storage
let nReviews = Number(localStorage.getItem("nReviews")) || 0;
if(nReviews !== 0) {
    review.textContent = nReviews;
} else {
    review.textContent = `🎉This is your first review.`;
}

