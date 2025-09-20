const dataLowercase = "azertyuiopqsdfghjklmwxcvbn";
const dataUppercase = dataLowercase.toUpperCase();
const dataNumbers = "0123456789";
const dataSymbols = "$^*ùm!:;,&é\"'(-è_ç)";
const rangeValue = document.getElementById("password-length");
// ici on récupere qu'il y a dans le curser du range à l'instant T
const passwordOutput = document.getElementById("password-output");
// on met le mdp à l'écran à la place de l'id pass...

function generatePassword() {
  let data = [];
  let password = "";

//   .checked permet de voir si la checkbox est valider grâce à l'id
  if (lowercase.checked) data.push(...dataLowercase);
  if (uppercase.checked) data.push(...dataUppercase);
  if (numbers.checked) data.push(...dataNumbers);
  if (symbols.checked) data.push(...dataSymbols);

//   on a mit les ... car on veut un tableau avec tout les éléments qui se suivent alors que sans les ... on a un tableau avec les donnée séparés en chaine de caractère

  if (data.length === 0) {
    alert("Veuillez sélectionner des critères");
    return;
  }

  for (i = 0; i < rangeValue.value; i++) {

    // tu continue à des lettre au hasard tant que i est < a rangevalue.value et tu me ft i++ pr ajt lettre

    password += data[Math.floor(Math.random() * data.length)];
    // avec la méthode Math.random on génére des lettre au hasard parmi la data.lenght
    // on a mit += pour que chaque lettre se colle psk sinon juste avec = :
    // i m m m m m m alors que ns on veut : immmmmmm
  }

  passwordOutput.value = password;
//   on donne la value du password à l'id en html

  passwordOutput.select();
//   la c comme si on selectionner le contenu mais sans la sourie

  document.execCommand("copy");
//   la on copie

  generateButton.textContent = "Copié !";
//   qd on appuie sur le bouton sa met copié 


  setTimeout(() => {
    generateButton.textContent = "Générer mot de passe";
  }, 2000);
//   toute les 2 sec tu met generer mdp comme sa des qu'on a copier apres sa nous le remet
}

generateButton.addEventListener("click", generatePassword);
