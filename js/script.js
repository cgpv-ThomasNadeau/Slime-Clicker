const slime = document.getElementById("slime");
const gelHtml = document.getElementById("nb-gel")
const gelpsHtml = document.getElementById("gel-ps")
const gelpcHtml = document.getElementById("gel-pc")
// sleep found on internet
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

var gel = 0;
var gelps = 0;
var gelpc = 1;
gelHtml.innerText = `${gel} gel`
gelpsHtml.innerText = `par seconde: ${gelps}`
gelpcHtml.innerText = `par click: ${gelpc}`

slime.addEventListener("click", () => {clickAnimation(); clickSlime();});

function clickSlime() {
    gel += gelpc;
    gelHtml.innerText = `${gel} gel`
}

function gelParSeconde() {
    if (gelps > 0) {
    gel += gelps
    gelHtml.innerText = `${gel} gel`
    }
}
setInterval(gelParSeconde, 1000);

async function clickAnimation() {
    slime.classList.toggle("animate");
    await sleep(50);
    slime.classList.toggle("animate");
}