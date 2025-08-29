document.addEventListener("DOMContentLoaded", function() {

    // Lógica para o Banner de Cookies (LGPD)
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookiesButton = document.getElementById('accept-cookies');

    // Função para verificar se o cookie de consentimento existe
    function hasCookieConsent() {
        return document.cookie.split(';').some((item) => item.trim().startsWith('grimoreal_consent='));
    }

    // Função para definir o cookie de consentimento
    function setCookieConsent() {
        // Define o cookie para expirar em 1 ano
        const expiryDate = new Date();
        expiryDate.setFullYear(expiryDate.getFullYear() + 1);
        document.cookie = "grimoreal_consent=true; expires=" + expiryDate.toUTCString() + "; path=/; SameSite=Lax";
    }

    // Mostra o banner se o consentimento ainda não foi dado
    if (!hasCookieConsent()) {
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 1000); // Pequeno delay para não ser tão intrusivo
    }

    // Evento de clique no botão de aceitar
    acceptCookiesButton.addEventListener('click', function() {
        setCookieConsent();
        cookieBanner.classList.remove('show');
    });

    // Bônus: Adiciona uma classe ao menu quando o usuário rolar a página
    // para diferenciar ainda mais do topo.
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

});