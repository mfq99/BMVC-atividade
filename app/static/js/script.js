document.addEventListener("DOMContentLoaded", function() {
    // Captura todos os blocos de produtos (cards)
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        card.addEventListener("click", function() {
            // Executa a troca de cor de fundo aleatória do seu script original
            document.body.style.backgroundColor = getRandomColor();
            
            // Captura as informações de texto internas dinamicamente
            const nomeRelogio = card.querySelector("h2").innerText;
            const precoRelogio = card.querySelector(".price").innerText;
            
            showAnimatedMessage(nomeRelogio, precoRelogio);
        });
    });
});

// Gera cores em tons escuros e elegantes para combinar com o tema do site
function getRandomColor() {
    const tonsEscuros = ['#0f0d1a', '#0d161a', '#1a140d', '#131a0d', '#1a0d0d', '#161616'];
    const randomIndex = Math.floor(Math.random() * tonsEscuros.length);
    return tonsEscuros[randomIndex];
}

function showAnimatedMessage(nome, preco) {
    alert("✨ [Item Selecionado] ✨\n\nModelo: " + nome + "\nValor: " + preco + "\n\nO JavaScript interceptou este clique com sucesso!");
}