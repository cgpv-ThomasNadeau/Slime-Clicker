const slime = document.getElementById("slime");
const gelHtml = document.getElementById("nb-gel");
const gelpsHtml = document.getElementById("gel-ps");
const gelpcHtml = document.getElementById("gel-pc");
const save = document.getElementById("save");
// sleep found on internet
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

var gel = Number(localStorage.getItem("gel") ?? 0);
var gelps = Number(localStorage.getItem("gelps") ?? 0);
var gelpc = Number(localStorage.getItem("gelpc") ?? 1); 

//overwrite enleve les /* */ pour pouvoir changer les valeurs que je ramene du storage si tu veut juste changer un truc met les autre en commentaire debrouille toi
/*
gel = 0;
gelps = 0;
gelpc = 1;
*/
gelHtml.innerText = `${gel} gel`
gelpsHtml.innerText = `par seconde: ${gelps}`
gelpcHtml.innerText = `par click: ${gelpc}`

slime.addEventListener("click", () => {clickAnimation(); clickSlime();});
save.addEventListener('click', storage);

function clickSlime() {
    gel += gelpc;
    gelHtml.innerText = `${gel} gel`
}

function gelParSeconde() {
    if (gelps != 0) {
    gel += gelps;
    gelHtml.innerText = `${gel} gel`;
    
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
    localStorage.setItem("gelps", gelps);
    localStorage.setItem("gelpc", gelpc);
}

const secret = document.getElementById("secret");
secret.addEventListener("click", secretf)
function secretf() {
    const body = document.querySelector("body")
    body.classList.toggle("secretback")
}