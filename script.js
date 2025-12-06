//Навигация по DOM - parentNode, nextSibling, previousSibling, childNodes

// let booksList = document.querySelector(`.books`);
// let booksElem = document.querySelector(`.book--two`);

// console.log("Навигация по DOM - parentNode, nextSibling, previousSibling, childNodes")
// // console.log(booksList.childNodes); // хранит все узлы элементы
// console.log(booksList.children); // хранит только элементы
// console.log(booksElem.parentNode) // узел к родительскому элементу 
// // 1.nextSibling – следующий соседний узел (справа)
// console.log(booksElem.nextSibling)
// // 2.previousSibling – предыдущий соседний узел (слева)
// console.log(booksElem.previousSiblingSibling)
// // 3.nextElementSibling - выведет следующий элемент
// console.log(booksElem.nextElementSibling)
// // 4.previousElementSibling - выведет предыдущий элемент
// console.log(booksElem.previousElementSibling)

// Работа с атрибутами 
const text = document.getElementById('text');

console.log(text.hasAttribute("id"))
console.log(text.hasAttribute("class"))

console.log(text.getAttribute("id"))

text.setAttribute("class", "123")

text.removeAttribute("class")

// dataset
const block = document.querySelector("#text");
// 1 способ
block.style.background = block.getAttribute("data-background");
// 2 способ
block.style.background = block.dataset.background


// Показать пароль
// const pass = document.getElementById('pass');
// const show = document.getElementById('show');

// show.addEventListener("click", () => {
//     console.log(show.checked)
//     // 1 способ
//     // if(show.checked){
//     //     pass.setAttribute("type", "text")
//     // }
//     // else{
//     //      pass.setAttribute("type", "password")
//     // }

//     // 2 способ
//     pass.setAttribute("type", show.checked ? "text" :  "password");   
// })


// Показать пароль c глазом c флагом
// const pass = document.getElementById('pass');
// const imgEye = document.getElementById('imgEye');

// let flag = false;

// imgEye.addEventListener("click", () => {
//     if(!flag){
//         pass.setAttribute("type", "text");
//         imgEye.setAttribute("src", "./image/open.png");
//         flag = true;
//     }
//     else{
//         pass.setAttribute("type", "password");
//         imgEye.setAttribute("src", "./image/close.png");
//         flag = false;
//     }
// })


const pass = document.getElementById('pass');
const imgEye = document.getElementById('imgEye');

imgEye.addEventListener("click", () => {
    const isPassword = pass.type === 'password';
    console.log(isPassword);
    pass.type = isPassword ? 'text' : 'password';
    imgEye.src = isPassword ? './image/open.png' : './image/close.png';
});