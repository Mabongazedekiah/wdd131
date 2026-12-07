document.getElementById("current-year").textContent = new Date().getFullYear();
document.getElementById("lastmodified").textContent = `Last modified: ${document.lastModified}`;
// Toggling mobile view class on the hamburger menu
const hamMenu = document.querySelector("#menu-icon");
const mainNav = document.querySelector(".navigation");

hamMenu.addEventListener("click", ()=>{
    mainNav.classList.toggle("open");
    hamMenu.classList.toggle("open");
});

// // Tracking number of posts made by user
// const form = document.getElementById("s-form");
// form.addEventListener("submit", ()=> {
//     let nPosts = Number(localStorage.getItem("nPosts")) || 0;
//     nPosts++;
//     localStorage.setItem("nPosts", nPosts);
// });

// // product array
// const products = [
//   // 1. ELECTRONICS
//   {
//     id: 1,
//     name: "HP EliteBook Laptop",
//     category: "Electronics",
//     price: 25000,
//     seller: "Mabonga",
//     location: "Chiromo Campus",
//     image: "images/laptop.webp"
//   },
//   {
//     id: 2,
//     name: "Wireless Headphones",
//     category: "Electronics",
//     price: 2500,
//     seller: "John",
//     location: "Main Campus",
//     image: "images/headphones.webp"
//   },
//   {
//     id: 3,
//     name: "Wireless Mouse",
//     category: "Electronics",
//     price: 1200,
//     seller: "Peter",
//     location: "Main Campus",
//     image: "images/mouse.webp"
//   },
//   {
//     id: 4,
//     name: "Samsung Galaxy A15",
//     category: "Electronics",
//     price: 18000,
//     seller: "Lenox",
//     location: "Parklands Campus",
//     image: "images/smartphone.webp"
//   },
//   {
//     id: 5,
//     name: "Bluetooth Speaker",
//     category: "Electronics",
//     price: 3500,
//     seller: "David",
//     location: "Main Campus",
//     image: "images/speaker.webp"
//   },
//   {
//     id: 6,
//     name: "64GB USB Flash Drive",
//     category: "Electronics",
//     price: 800,
//     seller: "Grace",
//     location: "Chiromo Campus",
//     image: "images/flash-drive.webp"
//   },

//   // 2. FURNITURE
//   {
//     id: 7,
//     name: "Study Desk",
//     category: "Furniture",
//     price: 4500,
//     seller: "Samuel",
//     location: "Main Campus",
//     image: "images/study-desk.webp"
//   },
//   {
//     id: 8,
//     name: "Ergonomic Office Chair",
//     category: "Furniture",
//     price: 5500,
//     seller: "Ruth",
//     location: "Chiromo Campus",
//     image: "images/office-chair.webp"
//   },
//   {
//     id: 9,
//     name: "Bedside Lamp",
//     category: "Furniture",
//     price: 1200,
//     seller: "Victor",
//     location: "Main Campus",
//     image: "images/lamp.webp"
//   },
//   {
//     id: 10,
//     name: "Small Bookshelf",
//     category: "Furniture",
//     price: 3000,
//     seller: "Diana",
//     location: "Kikuyu Campus",
//     image: "images/bookshelf.webp"
//   },
//   {
//     id: 11,
//     name: "Foldable Laundry Basket",
//     category: "Furniture",
//     price: 800,
//     seller: "Joseph",
//     location: "Main Campus",
//     image: "images/laundry-basket.webp"
//   },
//   {
//     id: 12,
//     name: "Single Bed Mattress",
//     category: "Furniture",
//     price: 6500,
//     seller: "Mercy",
//     location: "Chiromo Campus",
//     image: "images/mattress.webp"
//   },

//   // 3. STATIONERY
//   {
//     id: 13,
//     name: "Principles of Accounting Textbook",
//     category: "Stationery",
//     price: 1500,
//     seller: "James",
//     location: "Main Campus",
//     image: "images/accounting-book.webp"
//   },
//   {
//     id: 14,
//     name: "Scientific Calculator",
//     category: "Stationery",
//     price: 1200,
//     seller: "Ann",
//     location: "Chiromo Campus",
//     image: "images/calculator.webp"
//   },
//   {
//     id: 15,
//     name: "A4 Spiral Notebooks",
//     category: "Stationery",
//     price: 350,
//     seller: "Kevin",
//     location: "Main Campus",
//     image: "images/notebooks.webp"
//   },
//   {
//     id: 16,
//     name: "Student Backpack",
//     category: "Stationery",
//     price: 1800,
//     seller: "Lucy",
//     location: "Kikuyu Campus",
//     image: "images/backpack.webp"
//   },
//   {
//     id: 17,
//     name: "Sticky Notes Pack",
//     category: "Stationery",
//     price: 250,
//     seller: "Brian",
//     location: "Main Campus",
//     image: "images/sticky-notes.webp"
//   },
//   {
//     id: 18,
//     name: "Blue Ballpoint Pens",
//     category: "Stationery",
//     price: 150,
//     seller: "Sarah",
//     location: "Chiromo Campus",
//     image: "images/pens.webp"
//   },

//   // 4. FASHION
//   {
//     id: 19,
//     name: "Casual Hoodie",
//     category: "Fashion",
//     price: 1800,
//     seller: "Michael",
//     location: "Main Campus",
//     image: "images/hoodie.webp"
//   },
//   {
//     id: 20,
//     name: "White Sneakers",
//     category: "Fashion",
//     price: 2500,
//     seller: "Jane",
//     location: "Chiromo Campus",
//     image: "images/sneakers.webp"
//   },
//   {
//     id: 21,
//     name: "Classic Wristwatch",
//     category: "Fashion",
//     price: 1500,
//     seller: "Eric",
//     location: "Main Campus",
//     image: "images/watch.webp"
//   },
//   {
//     id: 22,
//     name: "Denim Jacket",
//     category: "Fashion",
//     price: 2200,
//     seller: "Alice",
//     location: "Kikuyu Campus",
//     image: "images/denim-jacket.webp"
//   },
//   {
//     id: 23,
//     name: "Baseball Cap",
//     category: "Fashion",
//     price: 700,
//     seller: "Daniel",
//     location: "Main Campus",
//     image: "images/cap.webp"
//   },
//   {
//     id: 24,
//     name: "Canvas Tote Bag",
//     category: "Fashion",
//     price: 900,
//     seller: "Esther",
//     location: "Chiromo Campus",
//     image: "images/tote-bag.webp"
//   }
// ];

// const electronics = products.filter((product) => product.category === "Electronics");
// const furniture = products.filter((product) => product.category === "Furniture");
// const fashion = products.filter((product) => product.category === "Fashion");
// const stationery = products.filter((product) => product.category === "Stationery");

// // populating the parent dynamically
// function displayProducts(products){
//     const parent = document.querySelector(".m-parent");
//     let figure = "";
//     for(const product of products){
//         figure += `<figure><figcaption>
//         <h2>${product.name}</h2>
//         <p>Ksh ${product.price}</p>
//         <button>View Details</button>
//         </figcaption>
//         <img src="${product.image}" alt="${product.name}" loading="lazy" height="250" width="auto">
//         </figure>`
//     };
//     parent.innerHTML = figure;
// };
// displayProducts(products);

// const categorySelect = document.getElementById("m-category");
// categorySelect.addEventListener("change", (e) => {
//     const category = e.target.value;

//     if (category === "all-categories") {
//         displayProducts(products);
//     } else if (category === "electronics") {
//         displayProducts(electronics);
//     } else if (category === "furniture") {
//         displayProducts(furniture);
//     } else if (category === "fashion") {
//         displayProducts(fashion);
//     } else if (category === "stationery") {
//         displayProducts(stationery);
//     }
// });
