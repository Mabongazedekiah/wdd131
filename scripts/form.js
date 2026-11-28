const year = document.getElementById("currentYear");
year.textContent = new Date().getFullYear();
document.getElementById("lastModified").innerHTML = document.lastModified;


// localStorage
const form = document.querySelector(".form");
form.addEventListener("submit" , ()=> {
    let nReviews = Number(localStorage.getItem("nReviews")) || 0;
    nReviews++;
    localStorage.setItem("nReviews", nReviews);
    form.reset();
})
// Dynamically generate products on select options
const products = [
  {
    id: "fc-1888",
    name: "flux capacitor",
    averagerating: 4.5
  },
  {
    id: "fc-2050",
    name: "power laces",
    averagerating: 4.7
  },
  {
    id: "fs-1987",
    name: "time circuits",
    averagerating: 3.5
  },
  {
    id: "ac-2000",
    name: "low voltage reactor",
    averagerating: 3.9
  },
  {
    id: "jj-1969",
    name: "warp equalizer",
    averagerating: 5.0
  }
];

const select =  document.querySelector("select");

products.forEach((product) => {
    const option = document.createElement("option");
    option.textContent = product.name;
    option.value = product.id;
    select.appendChild(option);
})




