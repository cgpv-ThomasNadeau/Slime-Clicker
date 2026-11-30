const slime = document.getElementById("slime");
const gelHtml = document.getElementById("nb-gel");
const gelpsHtml = document.getElementById("gel-ps");
const gelpcHtml = document.getElementById("gel-pc");
const save = document.getElementById("save");
const nbCursorHtml = document.getElementById("nb-curseur");
const nbUpgradeHtml = document.getElementById("nb-upgrade");
const prixCurseurHtml = document.getElementById("prix-curseur");
const prixUpgradeHtml = document.getElementById("prix-upgrade");
const CurseurHtml = document.getElementById("curseur");
const UpgradeHtml = document.getElementById("upgrade");
// sleep found on internet
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

var gel = Number(localStorage.getItem("gel") ?? 0);
var nbCursor = Number(localStorage.getItem("nbCursor") ?? 0);
var nbUpgrade = Number(localStorage.getItem("nbUpgrade") ?? 0);
var gelpc = nbUpgrade + 1; 
var gelps = gelpc * nbCursor;
var prixCurseur = CalculPrixCurseur();
var prixUpgrade = CalculPrixUpgrade();

//overwrite enleve les /* */ pour pouvoir changer les valeurs que je ramene du storage si tu veut juste changer un truc met les autre en commentaire debrouille toi
/*
gel = 0;
gelps = 0;
gelpc = 1;
*/

Affichage();
areYouPoor();

slime.addEventListener("click", () => {clickAnimation(); clickSlime();});
save.addEventListener('click', storage);
CurseurHtml.addEventListener('click', () => { if (CurseurHtml.classList.contains("rich")) { buyCurseur()} });
UpgradeHtml.addEventListener('click', () => { if (UpgradeHtml.classList.contains("rich")) { buyUpgrade()} });

function clickSlime() {
    gel += gelpc;
    Affichage();
    areYouPoor();
}

function buyCurseur(){
    gel -= prixCurseur;
    nbCursor += 1;
    gelpc = nbUpgrade + 1;
    gelps = gelpc * nbCursor;
    prixCurseur = CalculPrixCurseur();
    prixUpgrade = CalculPrixUpgrade();
    Affichage();
    areYouPoor();
}

function buyUpgrade(){
    gel -= prixUpgrade;
    nbUpgrade += 1;
    gelpc = nbUpgrade + 1;
    gelps = gelpc * nbCursor;
    prixCurseur = CalculPrixCurseur();
    prixUpgrade = CalculPrixUpgrade();
    Affichage();
    areYouPoor();
}

function gelParSeconde() {
    if (gelps != 0) {
    gel += gelps;
    Affichage();
    areYouPoor();
    }
}
setInterval(gelParSeconde, 1000);

async function clickAnimation() {
    slime.classList.toggle("animate");
    await sleep(50);
    slime.classList.toggle("animate");
}

function storage() {
    localStorage.setItem("gel", gel);
    localStorage.setItem("nbCursor", nbCursor);
    localStorage.setItem("nbUpgrade", nbUpgrade);
}

function areYouPoor(){
    if (gel >= prixCurseur) { 
        CurseurHtml.classList.add("rich");
        CurseurHtml.classList.remove("poor");
    }
    else {
        CurseurHtml.classList.remove("rich");
        CurseurHtml.classList.add("poor");
    }
    if (gel >= prixUpgrade) {
        UpgradeHtml.classList.add("rich");
        UpgradeHtml.classList.remove("poor");
    }
    else {
        UpgradeHtml.classList.remove("rich");
        UpgradeHtml.classList.add("poor");
    }
}

const secret = document.getElementById("secret");
secret.addEventListener("click", secretf)
function secretf() {
    const body = document.querySelector("body")
    body.classList.toggle("secretback")
}

function CalculPrixCurseur() {
    const base = 50;
    const alpha = 0.25;
    const beta = 1.05;
    const prix = base * Math.pow(1 + alpha, Math.pow(nbCursor, beta));
    return Math.round(prix);
}

function CalculPrixUpgrade() {
    const base = 200;
    const alpha = 0.25;
    const beta = 1.05;
    const prix = base * Math.pow(1 + alpha, Math.pow(nbUpgrade, beta));
    return Math.round(prix);
}

function Affichage() {
    gelHtml.innerText = `${gel} gel`
    gelpsHtml.innerText = `par seconde: ${gelps}`
    gelpcHtml.innerText = `par click: ${gelpc}`
    nbCursorHtml.innerText = nbCursor;
    nbUpgradeHtml.innerText = nbUpgrade;
    prixCurseurHtml.innerText = `${prixCurseur} gels`
    prixUpgradeHtml.innerText = `${prixUpgrade} gels`
}