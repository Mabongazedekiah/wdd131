// Accessing and appending new elements
const input = document.querySelector('#favchap');
const button = document.querySelector('button');
const list = document.querySelector('#list');

button.addEventListener("click" , function() {
    if (input.value.trim() !== "") {
        displayList(input.value);
        chaptersArray.push(input.value);
        setChaptersList();
        input.value = "";
        input.focus();
    }});

deleteButton.addEventListener("click", function() {
    list.removeChild(li);
    input.focus();
    input.value = "";
})

// storing user data to localstorage
let chaptersArray = getChaptersList() || [];
chaptersArray.forEach(chapter=>{
    displayList(chapter)}
);

function displayList(item) {
    let li = document.createElement("li");
    let deleteButton = document.createElement("button");
    li.textContent = item;
    deleteButton.textContent = "❌";
    deleteButton.classList.add("delete");
    li.append(deleteButton);
    list.append(li);
    deleteButton.addEventListener("click", function() {
        list.removeChild(li);
        deleteChapter(li.textContent);
        input.focus();
    });
    }

function setChaptersList() {
    sObject = JSON.stringify(chaptersArray);
    localStorage.setItem("myChaptersList", sObject);
}

function getChaptersList() {
    let chapters = JSON.parse(localStorage.getItem("myChaptersList"));
    return chapters;
}

function deleteChapter(chapter) {
    chapter = chapter.slice(0, chapter.length-1);
    chaptersArray = chaptersArray.filter(item => item !== chapter);
    setChaptersList();
}





