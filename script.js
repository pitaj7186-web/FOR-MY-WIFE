const tituloTexto = "💖 HAPPY INTERNACIONAL WOMEN'S DAYY 💖";
const mensagemTexto = "You're the best girlfriend I could EVER HAVE, I'm very gratefull to be your boyfriend! ❤️";

const mensagemPergaminho = `
IM WRITING THIS MENSSAGE FOR SOMEONE VERY SPECIALLL(MY GORGEOUS WIFE HIHIHIHHIHIHI), I want
to say that this they is very important(even tho I LITERALLY FORGOT BECAUSE I NEVER REMEMBER DATES)
and I think women's day is very important since women years ago had no freedom and still have less
than most men, and studies says only at 2050 smth will finally have no gender that is higher
than the other one. This day is also VERY IMPORTANT because it also means how much women suffer,
comparing to men women do always daily and men having no education at all and being mean to women by
no reason. I ALSOOO want to remind you that it also means everything you went through and that youre 
stronger than any other men, and even at hard moments women still chose the correct but harder path. I want to also tell you that you are very kind and 100% you and your mom and your sister and every 
women deserve to celebrate this day and I wanted to tell you to keep being strong and I know how much you 
are and you made me actually know how bad is the life of a woman even daily and that you are a really 
good women(AND WIFE OBV), because you were always kind even when you was at your worst and even tho was 
bc of me I'm really proud of you and it also made me learn and change, I know Im not so good reasuring
but still Ill change so I can help you when I do anything wrong. I DONT KNOW WHAT TO SAY REALLY
 BC LIKE I FEEL I WANNA SAY SMTH BUT IDK HOW ITS LIKE THAT YOURE REALLY KIND AND TO THINK ABOUT YOU
 ALREADY MAKES ME THINK ABOUT HOW KIND ARE YOU AND ALSO HOW A GOOD GIRLFRIEND YOU ARE AND IT MAKES
ME FEEL SMTH IDK LIKE THAT I WANT TO MAKE YOU FEEL THAT YOURE IMPORTANT AND IO WANNA GIVE YOU A THIGH HUGGGG
WELL THAT WAS ALL I HOPE YOU LIKED WHAT I DID EVEN THO wasn't THATTT GUDD BUT I TRIED AND I HOPE YOU LIKED IT,
BARDZO MOCNO CIEBIE KOCHAM MOJE KOCHANIE, IDK HOW TO SAY IN POLISH BUT I WANNA SAY THAT YOU MATTER 
SOO YOURE VERY IMPORTANT TO ME AND I HOPE YOU LIKED THE "GIFT" I MADE FOR YOUU!!!! MWAH MWAH MWAH MWAH 
MWAHHHHHHHHH VERY MUCH KISSES AND THIGH HUGSSS.
`;

let i = 0;
let j = 0;

/* botão nao */

let tamanhoBotao = 1;

function moverBotao() {

const botao = document.getElementById("nao");

tamanhoBotao -= 0.15;

if(tamanhoBotao <= 0){

botao.style.display = "none";

/* tocar som pop */
document.getElementById("popSound").play();

return;
}

botao.style.transform = "scale(" + tamanhoBotao + ")";

const larguraTela = window.innerWidth;
const alturaTela = window.innerHeight;

const larguraBotao = botao.offsetWidth;
const alturaBotao = botao.offsetHeight;

const x = Math.random() * (larguraTela - larguraBotao);
const y = Math.random() * (alturaTela - alturaBotao);

botao.style.position = "fixed";
botao.style.left = x + "px";
botao.style.top = y + "px";

}

/* clicar sim */

function clicouSim(){

document.getElementById("yaySound").play();

document.getElementById("pergunta").style.display="none";

formarCoracao();
chuvaAmor();

setTimeout(()=>{

document.querySelectorAll(".heartShape").forEach(el=>el.remove());

},3000);

/* mostrar texto */

setTimeout(()=>{

document.getElementById("surpresa").style.display="block";
escreverTitulo();

},3200);



}

/* efeito máquina */

function escreverTitulo(){

if(i < tituloTexto.length){

document.getElementById("titulo").innerHTML += tituloTexto.charAt(i);

i++;

setTimeout(escreverTitulo,80);

}else{

escreverMensagem();

}

}

function escreverMensagem(){

if(j < mensagemTexto.length){

document.getElementById("texto").innerHTML += mensagemTexto.charAt(j);

j++;

setTimeout(escreverMensagem,40);

}else{

/* mostrar botão */

document.getElementById("abrirPergaminho").style.display="inline-block";

}

}

function abrirCarta(){

let carta = document.getElementById("carta");

carta.classList.add("abrindo");

setTimeout(()=>{

carta.style.display="none";
document.getElementById("pergunta").style.display="block";

/* ❌ REMOVIDO escreverPergaminho daqui */

},600);

}

/* corações caindo */

setInterval(()=>{

let heart=document.createElement("div");

heart.className="heart";
heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";
heart.style.top="-50px";

heart.style.fontSize=(20 + Math.random()*20)+"px";

heart.style.animationDuration=(4 + Math.random()*4)+"s";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},8000);

},250);

function formarCoracao(){

for(let i=0;i<120;i++){

let heart=document.createElement("div");

heart.innerHTML="💖";
heart.className="heartShape";

heart.style.position="absolute";
heart.style.fontSize="24px";

let t=i/120*Math.PI*2;

let x=16*Math.pow(Math.sin(t),3);
let y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);

heart.style.left=(window.innerWidth/2 + x*15)+"px";
heart.style.top=(window.innerHeight/2 - y*15)+"px";

document.body.appendChild(heart);

heart.style.opacity="0";
heart.style.transform="scale(0)";

setTimeout(()=>{

heart.style.transition="all 0.5s";
heart.style.opacity="1";
heart.style.transform="scale(1)";

},50);

}

}

function chuvaAmor(){

setInterval(()=>{

let heart=document.createElement("div");

heart.className="rainHeart";
heart.innerHTML="💖";

heart.style.left=Math.random()*100+"vw";
heart.style.fontSize=(20+Math.random()*20)+"px";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),4000);

let conf=document.createElement("div");

conf.className="confetti";

conf.style.left=Math.random()*100+"vw";

let cores=["#ff4f7a","#ff9a9e","#ffffff","#ffd700"];

conf.style.background=cores[Math.floor(Math.random()*cores.length)];

document.body.appendChild(conf);

setTimeout(()=>conf.remove(),4000);

},150);

}

document.addEventListener("mousemove", function(e){

let heart=document.createElement("div");

heart.className="cursorHeart";
heart.innerHTML="💞";

heart.style.left=e.clientX+"px";
heart.style.top=e.clientY+"px";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},1000);

});

function escreverPergaminho(){

let texto = document.getElementById("textoPergaminho");
let pena = document.querySelector(".pena");

let i = 0;
let tempoInicio = Date.now();

function escrever(){

if(Date.now() - tempoInicio < 3000 && i < mensagemPergaminho.length){

texto.innerHTML += mensagemPergaminho.charAt(i);

i++;

setTimeout(escrever,40);

}else{

/* mostrar texto completo */

texto.innerHTML = mensagemPergaminho;

/* esconder pena */

pena.style.display = "none";

}

}

escrever();

}

function mostrarPergaminho(){

document.getElementById("pergaminho").style.display = "block";

/* esconder o botão */
document.getElementById("abrirPergaminho").style.display = "none";

escreverPergaminho();

}