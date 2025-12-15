document.addEventListener('DOMContentLoaded', function() {
    // ----------------------------------------------------
    // 1. Configuração do Botão de WhatsApp
    // ----------------------------------------------------
    const whatsappButton = document.getElementById('whatsapp-button');
    const phoneNumber = '17991362213';
    // Mensagem pré-preenchida
    const message = encodeURIComponent('Olá Kayan Web Design! Vi o seu site e gostaria de fazer um orçamento para criar um projeto digital de alto impacto. Podemos conversar?');
    
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`;

    whatsappButton.addEventListener('click', function() {
        window.open(whatsappLink, '_blank');
    });

    // ----------------------------------------------------
    // 2. Efeito Dinâmico: Animação de Entrada ao Rolar (Scroll Reveal)
    // ----------------------------------------------------
    
    // Seleciona todos os cards principais
    const scrollRevealElements = document.querySelectorAll('.card');

    // Opções do Intersection Observer
    const observerOptions = {
        root: null, // viewport como root
        rootMargin: '0px 0px -100px 0px', // Dispara 100px antes de chegar no fim da tela
        threshold: 0.1 // Dispara quando 10% do elemento estiver visível
    };

    // Cria o observador para os cards
    const cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona a classe 'visible' para disparar a animação CSS de slide
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observa cada card
    scrollRevealElements.forEach(element => {
        cardObserver.observe(element);
    });

    // ----------------------------------------------------
    // 3. Efeito Dinâmico: Animação Sequencial dos Serviços
    // ----------------------------------------------------

    const serviceItems = document.querySelectorAll('.animated-service');
    
    // Cria um observador para os serviços
    const serviceObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona a classe 'show' (com delay configurado no CSS)
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.5 // Dispara quando 50% do grid estiver visível
    });

    // Observa cada item de serviço
    serviceItems.forEach(item => {
        serviceObserver.observe(item);
    });
});