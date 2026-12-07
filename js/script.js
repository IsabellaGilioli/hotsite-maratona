
// DATA DO EVENTO
const dataEvento = new Date("2027-04-18T07:00:00");

// FUNÇÃO DA CONTAGEM REGRESSIVA
function atualizarContador() {

    // CAPTURAR A DATA ATUAL
    const dataAtual = new Date();

    // CALCULAR A DIFERENÇA ENTRE AS DATAS
    const diferenca = dataEvento - dataAtual;

    // LOCALIZAR O ELEMENTO DO HTML
    const contador = document.getElementById("contador");

    // VERIFICAR SE O CONTADOR EXISTE
    if (!contador) {
        return;
    }

    // VERIFICAR SE O EVENTO JÁ ACONTECEU
    if (diferenca <= 0) {
        contador.textContent = "A MARATONA COMEÇOU!";
        return;
    }

    // CALCULAR OS DIAS
    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    // CALCULAR AS HORAS
    const horas = Math.floor(
        (diferenca / (1000 * 60 * 60)) % 24
    );

    // CALCULAR OS MINUTOS
    const minutos = Math.floor(
        (diferenca / (1000 * 60)) % 60
    );

    // CALCULAR OS SEGUNDOS
    const segundos = Math.floor(
        (diferenca / 1000) % 60
    );

    // MOSTRAR A CONTAGEM NA TELA
    contador.textContent =
        dias + " dias | " +
        horas + " horas | " +
        minutos + " minutos | " +
        segundos + " segundos";
}

// EXECUTAR A FUNÇÃO IMEDIATAMENTE
atualizarContador();

// ATUALIZAR A CONTAGEM A CADA SEGUNDO
setInterval(atualizarContador, 1000);


// SLIDER DE IMAGENS

// VERIFICAR SE O SLIDER EXISTE NA PÁGINA
if (document.getElementById("imagem-slider")) {

    // LISTA COM AS CINCO IMAGENS
    const imagens = [
        "imagens/SLIDE1.png",
        "imagens/SLIDE2.png",
        "imagens/SLIDE3.png",
        "imagens/SLIDE4.png",
        "imagens/SLIDE5.png"
    ];

    // COMEÇAR PELA PRIMEIRA IMAGEM
    let imagemAtual = 0;

    // LOCALIZAR A IMAGEM NO HTML
    const imagemSlider = document.getElementById("imagem-slider");

    // LOCALIZAR OS BOTÕES
    const botaoAnterior = document.getElementById("anterior");
    const botaoProximo = document.getElementById("proximo");

    // FUNÇÃO PARA MOSTRAR A IMAGEM
    function mostrarImagem() {

        imagemSlider.src = imagens[imagemAtual];

    }

    // AVANÇAR PARA A PRÓXIMA IMAGEM
    function proximaImagem() {

        imagemAtual++;

        if (imagemAtual >= imagens.length) {
            imagemAtual = 0;
        }

        mostrarImagem();

    }

    // VOLTAR PARA A IMAGEM ANTERIOR
    function imagemAnterior() {

        imagemAtual--;

        if (imagemAtual < 0) {
            imagemAtual = imagens.length - 1;
        }

        mostrarImagem();

    }

    // CONFIGURAR OS BOTÕES
    botaoProximo.addEventListener("click", proximaImagem);

    botaoAnterior.addEventListener("click", imagemAnterior);

    // TROCAR AUTOMATICAMENTE A CADA 4 SEGUNDOS
    setInterval(proximaImagem, 4000);

}


// FORMULÁRIO DE INSCRIÇÃO

// LOCALIZAR O FORMULÁRIO
const formulario = document.getElementById("form-inscricao");

// LOCALIZAR O ESPAÇO DO RESULTADO
const resultadoIMC = document.getElementById("resultado-imc");

// VERIFICAR SE O FORMULÁRIO EXISTE NA PÁGINA
if (formulario) {

    // EXECUTAR QUANDO O USUÁRIO ENVIAR O FORMULÁRIO
    formulario.addEventListener("submit", function(event) {

        // IMPEDIR O ENVIO AUTOMÁTICO
        event.preventDefault();

        // CAPTURAR O PESO E A ALTURA
        const peso = Number(document.getElementById("peso").value);

        const altura = Number(document.getElementById("altura").value);

        // CALCULAR O IMC
        const imc = peso / (altura * altura);

        // VERIFICAR SE O IMC ESTÁ FORA DA FAIXA PERMITIDA
        if (imc < 17 || imc > 35) {

            resultadoIMC.textContent =
                "Inscrição não permitida. Seu IMC é " +
                imc.toFixed(2) +
                ". A faixa permitida é de 17 a 35.";

            resultadoIMC.style.color = "#cc3333";

        } else {

            resultadoIMC.textContent =
                "IMC: " + imc.toFixed(2) +
                " — Inscrição validada com sucesso!";

            resultadoIMC.style.color = "#27834a";

        }

    });

}


// GALERIA DE IMAGENS EM DESTAQUE

// LOCALIZAR AS IMAGENS DA GALERIA
const fotosCidade = document.querySelectorAll(".foto-cidade img");

// LOCALIZAR A ÁREA DE DESTAQUE
const imagemDestaque = document.getElementById("imagem-destaque");

// LOCALIZAR A IMAGEM AMPLIADA
const imagemAmpliada = document.getElementById("imagem-ampliada");

// LOCALIZAR O BOTÃO DE FECHAR
const fecharImagem = document.getElementById("fechar-imagem");

// VERIFICAR SE A GALERIA EXISTE
if (imagemDestaque) {

    // PERCORRER TODAS AS FOTOGRAFIAS
    fotosCidade.forEach(function(foto) {

        // ABRIR A FOTO QUANDO FOR CLICADA
        foto.addEventListener("click", function() {

            imagemAmpliada.src = foto.src;

            imagemAmpliada.alt = foto.alt;

            imagemDestaque.style.display = "flex";

        });

    });

    // FECHAR A IMAGEM
    fecharImagem.addEventListener("click", function() {

        imagemDestaque.style.display = "none";

    });

    // FECHAR AO CLICAR NO FUNDO ESCURO
    imagemDestaque.addEventListener("click", function(event) {

        if (event.target === imagemDestaque) {

            imagemDestaque.style.display = "none";

        }

    });

}
