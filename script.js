const mensaje = `
Hola mi niña de las palmeritas,

Te felicito por haber culminado tu curso.

Sé que te esforzaste mucho y me lo demostrabas quedándote conmigo jugando Fortnite.

Te amo mucho, no lo olvides.

🌸🩷
`;

function abrirCarta(){

    document
    .getElementById("sobre")
    .classList.add("abierto");

    escribirTexto();

}

function escribirTexto(){

    let texto =
    document.getElementById("texto");

    texto.innerHTML = "";

    let i = 0;

    let intervalo =
    setInterval(()=>{

        texto.innerHTML +=
        mensaje.charAt(i);

        i++;

        if(i >= mensaje.length){

            clearInterval(intervalo);

        }

    },35);

}

/* ESTRELLAS */

for(let i=0;i<70;i++){

    let estrella =
    document.createElement("div");

    estrella.classList.add("estrella");

    estrella.innerHTML = "✦";

    estrella.style.left =
    Math.random()*100 + "vw";

    estrella.style.top =
    Math.random()*100 + "vh";

    estrella.style.animationDelay =
    Math.random()*2 + "s";

    document.body.appendChild(estrella);

}

/* PÉTALOS */

for(let i=0;i<25;i++){

    let petalo =
    document.createElement("div");

    petalo.classList.add("petalo");

    petalo.innerHTML = "🌸";

    petalo.style.left =
    Math.random()*100 + "vw";

    petalo.style.animationDuration =
    (8 + Math.random()*8) + "s";

    petalo.style.animationDelay =
    Math.random()*5 + "s";

    document.body.appendChild(petalo);

}