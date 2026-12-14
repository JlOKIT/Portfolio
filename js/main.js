/**
 * ============================================
 * MAIN.JS — Интерактивность и анимации
 * ============================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initScrollAnimations();
  initContactForm();
  initSmoothScroll();
});

/* ============================================
   HEADER — Эффект при скролле
   ============================================ */
function initHeader() {
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  }, { passive: true });
}

/* ============================================
   MOBILE NAV — Бургер-меню
   ============================================ */
function initMobileNav() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const navLinks = nav.querySelectorAll('.header__nav-link');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });

  // Закрытие при клике на ссылку
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Закрытие при Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      burger.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ============================================
   SCROLL ANIMATIONS — Intersection Observer
   ============================================ */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  
  if (!elements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Добавляем задержку для последовательной анимации
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  elements.forEach(el => observer.observe(el));
}

/* ============================================
   CONTACT FORM — Обработка отправки
   ============================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Валидация
    if (!data.name || !data.email || !data.message) {
      showNotification('Пожалуйста, заполните все поля', 'error');
      return;
    }

    if (!isValidEmail(data.email)) {
      showNotification('Введите корректный email', 'error');
      return;
    }

    // Имитация отправки
    const submitBtn = form.querySelector('.form__submit');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;

    setTimeout(() => {
      showNotification('Сообщение отправлено! Я свяжусь с вами в ближайшее время.', 'success');
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });
}

/* ============================================
   SMOOTH SCROLL — Плавная прокрутка
   ============================================ */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (!target) return;
      
      e.preventDefault();
      
      const headerHeight = document.getElementById('header').offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });
}

/* ============================================
   УТИЛИТЫ
   ============================================ */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showNotification(message, type = 'info') {
  // Удаляем предыдущее уведомление
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.textContent = message;
  
  // Стили для уведомления
  Object.assign(notification.style, {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    padding: '1rem 1.5rem',
    borderRadius: '12px',
    fontSize: '0.9rem',
    fontWeight: '500',
    zIndex: '9999',
    maxWidth: '400px',
    animation: 'fadeInUp 0.3s ease forwards',
    backdropFilter: 'blur(10px)',
    border: '1px solid',
  });

  if (type === 'success') {
    notification.style.background = 'rgba(0, 206, 201, 0.15)';
    notification.style.borderColor = 'rgba(0, 206, 201, 0.3)';
    notification.style.color = '#81ecec';
  } else if (type === 'error') {
    notification.style.background = 'rgba(255, 107, 107, 0.15)';
    notification.style.borderColor = 'rgba(255, 107, 107, 0.3)';
    notification.style.color = '#ff6b6b';
  } else {
    notification.style.background = 'rgba(108, 92, 231, 0.15)';
    notification.style.borderColor = 'rgba(108, 92, 231, 0.3)';
    notification.style.color = '#a29bfe';
  }

  document.body.appendChild(notification);

  // Автоудаление
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(10px)';
    notification.style.transition = 'all 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}
