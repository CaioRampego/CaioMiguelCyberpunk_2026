const formulario = document.getElementById("formulario");
const telefone = document.getElementById("telefone");
const resposta = document.getElementById("resposta");

// coloca a máscara (11) 99999-9999 enquanto a pessoa digita
telefone.addEventListener("input", function(){
    let n = telefone.value.replace(/\D/g, "").slice(0, 11);

    if (n.length > 6) {
        n = "(" + n.slice(0, 2) + ") " + n.slice(2, 7) + "-" + n.slice(7);
    } else if (n.length > 2) {
        n = "(" + n.slice(0, 2) + ") " + n.slice(2);
    } else if (n.length > 0) {
        n = "(" + n;
    }

    telefone.value = n;
});

// ao enviar, mostra uma mensagem e limpa o formulário
formulario.addEventListener("submit", function(e){
    e.preventDefault();   // impede a página de recarregar
    resposta.textContent = "Mensagem enviada com sucesso! Obrigado pelo contato.";
    formulario.reset();
});