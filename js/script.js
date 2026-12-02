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
const modale = document.getElementById('maModale');
const backgrounds = document.querySelectorAll(".img-small");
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
save.addEventListener('click', () => { storage(); snackbar("Progression sauvegardée");} );
CurseurHtml.addEventListener('click', () => { if (CurseurHtml.classList.contains("rich")) { buyCurseur()} });
UpgradeHtml.addEventListener('click', () => { if (UpgradeHtml.classList.contains("rich")) { buyUpgrade()} });

document.getElementById('settings').addEventListener('click', () => {
    modale.showModal();   // ouvre en mode modal
});

document.getElementById('btnFermer').addEventListener('click', () => {
    modale.close();       // ferme la modale
});

document.getElementById('save-config').addEventListener('click', setConfig)

for (let i = 0; i < backgrounds.length; i++) {
    backgrounds[i].addEventListener('click', () => {selectBackground(i)})
}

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

function snackbar(message) {
    var snackbar = document.getElementById("snackbar");
    snackbar.innerText = message;
    snackbar.className = "show";
    setTimeout(function () { snackbar.className = snackbar.className.replace("show", ""); }, 2000);
} 

function selectBackground(img) {
    for (let i = 0; i < backgrounds.length; i++) {
        if (i == img) {
            backgrounds[i].classList.add("selected")
        }
        else { backgrounds[i].classList.remove("selected") }
    }
}

function setConfig(){
    let img = document.querySelector(".selected").getAttribute("name");
    document.querySelector("body").className = img;
    let shopname = document.querySelector("#shopname").value;
    if (shopname == "") { shopname = "Slime's forest";}
    let boutique = document.querySelector("#NomBoutique");
    boutique.innerHTML = shopname;
}

const secret = document.getElementById("secret");
secret.addEventListener("click", secretf)
function secretf() {
    const body = document.querySelector("body")
    body.classList.toggle("secretback")
}


//#region code took online to make particles appear on click
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});


const particleImage = new Image();
particleImage.src = '../assets/images/Gel.webp';

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 10 + 5; // Width & height in pixels (15px to 40px)

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 6 + 2;

        this.speedX = Math.cos(angle) * velocity;
        this.speedY = Math.sin(angle) * velocity;

        this.alpha = 1;
        this.decay = Math.random() * 0.02 + 0.015;
        this.gravity = 0.32;
        this.friction = 0.93;

        // Optional: Add random spin to each image
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
    }

    update() {
        this.speedX *= this.friction;
        this.speedY *= this.friction;
        this.speedY += this.gravity;

        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        this.alpha -= this.decay;
    }

    draw() {
        // Only draw once the image has finished loading
        if (!particleImage.complete) return;

        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha);

        // Move canvas origin to the particle's center to rotate smoothly
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        // Draw the image centered on the coordinates
        ctx.drawImage(
            particleImage,
            -this.size / 2,
            -this.size / 2,
            this.size,
            this.size
        );

        ctx.restore();
    }
}

let particles = [];

slime.addEventListener('click', (event) => {
    const particleCount = 15; // Slightly lower count works better for larger images
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(event.clientX, event.clientY));
    }
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();

        if (particles[i].alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    requestAnimationFrame(animate);
}

animate();
//#endregion
