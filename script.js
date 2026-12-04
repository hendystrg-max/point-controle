let phrase = "Bonjour le monde.";
let longueur = 0;
let mots = 0;
let voyelles = 0;
let caractere = phrase[longueur];

while (caractere !== ".") {
  if (caractere === " ") {
    mots = mots + 1;
  }
  if ("aeiouyàâäéèêëîïôöùûü".includes(caractere.toLowerCase())) {
    voyelles = voyelles + 1;
  }
  longueur = longueur + 1;
  caractere = phrase[longueur];
}

mots = mots + 1;

console.log("Longueur :", longueur);
console.log("Mots :", mots);
console.log("Voyelles :", voyelles);