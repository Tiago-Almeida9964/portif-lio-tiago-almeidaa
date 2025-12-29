/*
   Arquivo JavaScript do portfólio.
   Aqui irei uma só coisa:
   - Trocar o conteúdo da coluna direita quando clicamos nos balõezinhos.
*/

// Esta função só roda depois que todo o HTML foi carregado
document.addEventListener("DOMContentLoaded", function () {
    // 1) TROCAR AS SEÇÕES QUANDO CLICAMOS NOS BALÕEZINHOS

    // Peguei todos os botões que têm a classe "botao-balao"
    var botoesBalao = document.querySelectorAll(".botao-balao");

    // Peguei todas as seções de conteúdo (Sobre, Formação, Redes Sociais, Portifólio, Contato)
    var secoes = document.querySelectorAll(".secao");

    // Para cada botão de balão, adicionamos um "ouvinte" de clique
    botoesBalao.forEach(function (botao) {
        botao.addEventListener("click", function () {
            // Peguei o valor do atributo data-alvo, que indica qual seção deve aparecer
            var alvo = this.getAttribute("data-alvo");

            // Primeiro, escondi todas as seções
            secoes.forEach(function (secao) {
                secao.classList.remove("ativa");
            });

            // Depois, mostro apenas a seção que tem o id igual ao "alvo"
            var secaoMostrar = document.getElementById(alvo);
            if (secaoMostrar) {
                secaoMostrar.classList.add("ativa");
            }

            // Agora, tiro a classe "ativo" de todos os botões
            botoesBalao.forEach(function (outroBotao) {
                outroBotao.classList.remove("ativo");
            });

            // E colocamos a classe "ativo" apenas no botão que foi clicado
            this.classList.add("ativo");
        });
    });
});
