// CONFIGURAÇÃO DO SEU NÚMERO
const phoneConfig = {
    number: "5511999999999", // SUBSTITUA PELO SEU NÚMERO
};

// 1. Lógica do Cursor Personalizado
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
const links = document.querySelectorAll('a, button');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Pequeno delay para o seguidor criar efeito fluido
    setTimeout(() => {
        follower.style.left = e.clientX + 'px';
        follower.style.top = e.clientY + 'px';
    }, 50);
});

// Efeito magnético nos links
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        follower.style.transform = 'translate(-50%, -50%) scale(2)';
        follower.style.background = 'rgba(255, 255, 255, 0.1)';
        follower.style.border = 'none';
    });
    link.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        follower.style.transform = 'translate(-50%, -50%) scale(1)';
        follower.style.background = 'transparent';
        follower.style.border = '1px solid rgba(255,255,255,0.3)';
    });
});

// 2. Formulário para WhatsApp
document.getElementById('wppForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const empresa = document.getElementById('empresa').value;
    const mensagem = document.getElementById('mensagem').value;

    let texto = `*NOVA SOLICITAÇÃO VIA SITE*%0A%0A`;
    texto += `*Cliente:* ${nome}%0A`;
    if(empresa) texto += `*Empresa/Local:* ${empresa}%0A`;
    texto += `*Detalhes:* ${mensagem}`;

    window.open(`https://wa.me/${phoneConfig.number}?text=${texto}`, '_blank');
});

// 3. Botão Flutuante
document.getElementById('floatBtn').addEventListener('click', function(e) {
    e.preventDefault();
    window.open(`https://wa.me/${phoneConfig.number}`, '_blank');
});

// --- LÓGICA DO MENU MOBILE ---
const menuIcon = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

// Abrir/Fechar Menu
menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuIcon.classList.toggle('open');
});

// Função para fechar menu ao clicar em um link (chamada no HTML)
function closeMenu() {
    navLinks.classList.remove('active');
    menuIcon.classList.remove('open');
}