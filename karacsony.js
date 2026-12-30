let fa = document.getElementById("fa");
let gomb = document.getElementById("kapcsolo");

gomb.addEventListener("click", function () {
  // ha rajta van az osztaly leveszi, ha nincs akkor rateszi
  fa.classList.toggle("vilagit");

  if (fa.classList.contains("vilagit")) {
    gomb.textContent = "Fények kikapcsolása";
  } else {
    gomb.textContent = "Fények bekapcsolása";
  }
});
