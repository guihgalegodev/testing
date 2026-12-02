const titulo = document.querySelector("h1");

function changeColor(color) {
  titulo.style.color = color;
}

titulo.addEventListener("click", () => {
  changeColor("tomato");
});
