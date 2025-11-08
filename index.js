
 const resultado = document.getElementById("gorjeta"); //pegando o elemento do html

function calcular(event) { //função para calcular a gorjeta
    event.preventDefault(); // Impede o reload da página
    const por = Number(document.getElementById("porcentagem").value.replace(',', '.'));
    const valor = Number(document.getElementById("valor").value.replace(',', '.'));
    const origin = document.getElementById("origin");
    const futu = document.getElementById("futu");
    if (isNaN(por) || isNaN(valor)) {
        alert ("Por favor, insira um valor numérico válido.");
        return;
    }
    
    const gorjeta = valor*(por / 100);
    resultado.textContent = `R$${gorjeta.toFixed(2)}`;
    origin.textContent = `R$${valor.toFixed(2)}`;
    const total = gorjeta + valor;
    futu.textContent = `R$${total.toFixed(2)}`;
    

} 