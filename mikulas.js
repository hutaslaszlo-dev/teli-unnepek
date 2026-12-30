// ezek kozul kapunk egyet
let ajandekok = [
  "🍫 Csokimikulást kaptál!",
  "🍊 Mandarint kaptál!",
  "🥜 Földimogyorót kaptál!",
  "🍬 Szaloncukrot kaptál!",
  "🧸 Egy plüssmacit kaptál!",
  "🌿 Virgácsot kaptál! Jövőre legyél jobb!"
];

let csizma = document.getElementById("csizma");
let szoveg = document.getElementById("ajandek");

csizma.addEventListener("click", function () {
  // veletlen szam 0 es 5 kozott
  let szam = Math.floor(Math.random() * ajandekok.length);
  szoveg.textContent = ajandekok[szam];
});
