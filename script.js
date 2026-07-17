


    const botao=document.getElementById("btn");
botao.addEventListener("click", () =>{
const nome=document.getElementById("nomeCliente").value;
const altura=document.getElementById("alturaCliente").value;
const idade=document.getElementById("idadeCliente").value;
const peso=document.getElementById("pesoCliente").value;
const resultado=document.getElementById("resultado");

let imc=peso/(altura*altura);
let mensagem= "";



switch (true) {
    case (imc < 18.5):
        mensagem=`${nome} voce esta abaixo do peso ideal`;
        resultado.style.color="green";
        resultado.style.backgroundColor="black";
        break;
        case (imc >=18.5 && imc <25):

     mensagem=`${nome} você esta no peso normal`;
       resultado.style.color="green";
       resultado.style.backgroundColor="black"
        break;
        case(imc >= 25 && imc <30):
        mensagem=`${nome} voce esta no sobrepeso tome cuidado`;
        resultado.style.color="orange";
        resultado.style.backgroundColor="black";
        break;
        case(imc >=30 && imc <=40):
        mensagem=`${nome} voce esta obeso por favor cuide-se`;
        resultado.style.color="red";
        resultado.style.backgroundColor="black";
        break;

    default:
        mensagem=`${nome} voce esta na obesidade extrema`;
        resultado.style.color="red";
        resultado.style.backgroundColor="black";
        break;
    
}     
  resultado.textContent= mensagem;  




})