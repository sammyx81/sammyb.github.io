const text = document.getElementById("text");
const button = document.getElementById("btn");

button.addEventListener("click", function () {
    const color = "#" + Math.floor(Math.random() * 16777215).toString(16);
    text.style.color = color;
});