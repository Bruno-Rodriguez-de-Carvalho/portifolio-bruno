/**
 * JAVASCRIPT PRINCIPAL - PORTFÓLIO BRUNO RODRIGUEZ DE CARVALHO
 * Funcionalidades: Menu responsivo, Rolagem suave, Animações ao rolar (Intersection Observer)
 * e validação/feedback do formulário de contato.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- INICIALIZAÇÃO DE ELEMENTOS ---
  const header = document.getElementById('header');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit-btn');

  // --- 1. CONTROLE DO MENU RESPONSIVO (HAMBÚRGUER) ---
  const toggleMenu = () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    
    // Atualiza estados visuais e de acessibilidade
    menuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    mobileMenu.setAttribute('aria-hidden', isExpanded);
    
    // Evita scroll no body quando o menu estiver aberto
    document.body.style.overflow = !isExpanded ? 'hidden' : '';
  };

  const closeMenu = () => {
    menuToggle.classList.remove('active');
    mobileMenu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  menuToggle.addEventListener('click', toggleMenu);

  // Fecha o menu ao clicar nos links internos
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Fecha o menu ao redimensionar a tela para desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      closeMenu();
    }
  });


  // --- 2. EFEITO DE NAVBAR FIXA AO ROLAR (STICKY HEADER) ---
  const handleScrollHeader = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScrollHeader);
  handleScrollHeader(); // Executa ao carregar a página caso inicie com scroll


  // --- 3. ROLAGEM SUAVE (SMOOTH SCROLL) PARA ANCORAS ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Calcula a posição descontando a altura da navbar fixa
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  // --- 4. ANIMAÇÃO DE REVELAÇÃO AO ROLAR (INTERSECTION OBSERVER) ---
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Para de observar o elemento uma vez revelado
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15, // Revela quando 15% do elemento estiver visível
      rootMargin: '0px 0px -50px 0px' // Margem inferior ligeira para conforto visual
    });

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback para navegadores legados: exibe todos imediatamente
    revealElements.forEach(el => el.classList.add('active'));
  }


  // --- 5. ENVIO E VALIDAÇÃO DO FORMULÁRIO DE CONTATO (SIMULAÇÃO) ---
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      // Validação básica adicional (redundante ao atributo 'required')
      if (!name || !email || !message) {
        showStatus('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
      }

      // Estado de carregamento do botão
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Enviando...</span>';

      // Simulação de envio com temporizador
      setTimeout(() => {
        // Sucesso simulado
        showStatus('Mensagem enviada com sucesso! Obrigado pelo contato, Bruno responderá em breve.', 'success');
        contactForm.reset();
        
        // Restaura botão de envio
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Limpa a mensagem de status após 5 segundos
        setTimeout(() => {
          formStatus.textContent = '';
          formStatus.className = 'form-status';
        }, 5000);

      }, 1500);
    });
  }

  // Função auxiliar para exibir o status de envio do formulário
  function showStatus(text, type) {
    formStatus.textContent = text;
    formStatus.className = `form-status ${type}`;
  }
});
