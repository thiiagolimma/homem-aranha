const perguntas=[

{
pergunta:"Qual é o verdadeiro nome do Homem-Aranha?",
opcoes:["Bruce Wayne","Peter Parker","Tony Stark"],
correta:1
},

{
pergunta:"Quem picou Peter?",
opcoes:["Uma cobra","Uma aranha radioativa","Um escorpião"],
correta:1
},

{
pergunta:"Qual cidade ele protege?",
opcoes:["Gotham","Nova York","Metrópolis"],
correta:1
},

{
pergunta:"Quem é sua tia?",
opcoes:["May Parker","Lois Lane","Martha Kent"],
correta:0
},

{
pergunta:"Qual seu sentido especial?",
opcoes:["Visão Raio X","Sentido Aranha","Super Audição"],
correta:1
}

];

let atual=0;
let acertos=0;

mostrarPergunta();

function mostrarPergunta(){

if(atual>=perguntas.length){

document.getElementById("quiz").innerHTML=
"<h2>Parabéns!</h2><h3>Você completou o rosto do Homem-Aranha!</h3>";

return;

}

document.getElementById("pergunta").innerHTML=perguntas[atual].pergunta;

let html="";

perguntas[atual].opcoes.forEach((opcao,i)=>{

html+=`<button onclick="responder(${i})">${opcao}</button>`;

});

document.getElementById("respostas").innerHTML=html;

}

function responder(opcao){

if(opcao===perguntas[atual].correta){

acertos++;

let porcentagem=100-(acertos/perguntas.length)*100;

document.getElementById("cobertura").style.height=porcentagem+"%";

}

atual++;

mostrarPergunta();

}
