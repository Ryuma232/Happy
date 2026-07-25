const particulas =
document.getElementById("particulas");


const colores=[

"#FFD166",
"#F6BD60",
"#E9C46A",
"#D4A373",
"#B08968"

];


const figuras=[

"★",
"●",
"✦",
"◆"

];



// PARTICULAS MAS LENTAS

for(let i=0;i<40;i++){


let f=document.createElement("div");


f.className="figura";


f.innerHTML=
figuras[
Math.floor(Math.random()*figuras.length)
];



f.style.color=
colores[
Math.floor(Math.random()*colores.length)
];



f.style.left=
Math.random()*100+"%";



f.style.fontSize=
(15+Math.random()*25)+"px";



f.style.animationDuration=
(12+Math.random()*15)+"s";



f.style.animationDelay=
Math.random()*10+"s";



particulas.appendChild(f);


}






// BOTON


const boton=
document.getElementById("entrar");


const inicio=
document.querySelector(".inicio");


const sorpresa=
document.querySelector(".sorpresa");


const musica=
document.getElementById("musica");



boton.onclick=()=>{


musica.play();



inicio.style.opacity=0;


sorpresa.classList.add("activa");


};







// CARTA


const carta=
document.getElementById("carta");


const mensaje=
document.getElementById("mensaje");


const texto=
document.getElementById("texto");



let frase=

    `Feliz cumpleaños Yeyssi bot, sonrisas y cosas bonitas xd. \n\nEspero que todos tus deseos se cumplan.\n\n¡PASALA BIEN!`;



carta.onclick=()=>{


// cambiar imagen

carta.src=
"img/carta_abierta.png";


// mostrar texto

mensaje.style.display="block";


// confeti

confeti();



// escribir

texto.innerHTML="";


let i=0;


function escribir(){


if(i<frase.length){


texto.innerHTML+=frase[i];

i++;


setTimeout(escribir,70);


}

}


escribir();


};








function confeti(){


for(let i=0;i<100;i++){


let c=document.createElement("div");


c.className="confeti";


c.style.left=
Math.random()*100+"%";


c.style.background=
colores[
Math.floor(Math.random()*colores.length)
];


c.style.animationDuration=
(3+Math.random()*3)+"s";


document.body.appendChild(c);



setTimeout(()=>{

c.remove();

},6000);


}


}