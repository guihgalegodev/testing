const titulo = document.querySelector("h1");
const p = document.querySelectorAll("p");

function changeColor(color) {
  titulo.style.color = color;
}

titulo.addEventListener("click", () => {
  changeColor("tomato");
});

p.forEach((paragrafo) => {
  paragrafo.style.color = "red";
});
