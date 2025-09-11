// ===== Botão do WhatsApp =====
const numeroWhatsApp = "557182925755";
const mensagem = "Vim fazer meu orçamento!";

const btnWhatsapp = document.getElementById('btn-whatsapp');
if (btnWhatsapp) {
    btnWhatsapp.addEventListener('click', (e) => {
        e.preventDefault();
        const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
        window.open(url, '_blank');
    });
}

// ===== Cards de Serviços também vão para o WhatsApp =====
const cardsServicos = document.querySelectorAll('.servicos .card');
cardsServicos.forEach(card => {
    card.addEventListener('click', () => {
        const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
        window.open(url, '_blank');
    });
});
// ===== Animação de Revelação ao Rolar para TODOS os itens =====

// Esta função verifica se o elemento está visível na viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    // Um offset de 100px para que a animação comece um pouco antes do elemento estar totalmente visível
    const offset = 100;
    return (
        rect.top <= (window.innerHeight - offset) &&
        rect.bottom >= offset &&
        rect.left <= (window.innerWidth - offset) &&
        rect.right >= offset
    );
}

// Função para revelar elementos
function revealElements() {
    // Seleciona todos os elementos que têm a classe 'reveal-item', 'card' ou 'product-item'
    // E que AINDA NÃO FORAM REVELADOS
    const elementsToReveal = document.querySelectorAll('.reveal-item:not(.revealed), .card:not(.revealed), .product-item:not(.revealed)');

    elementsToReveal.forEach(element => {
        if (isElementInViewport(element)) {
            element.classList.add('revealed'); // Adiciona a classe 'revealed' para ativar a transição
        }
    });
}

// Adiciona um listener para o evento de rolagem (scroll)
window.addEventListener('scroll', revealElements);

// Chama a função uma vez ao carregar a página para revelar elementos já visíveis
document.addEventListener('DOMContentLoaded', revealElements);

// Opcional: Chamar a função em redimensionamento de janela (para mobile)
window.addEventListener('resize', revealElements);