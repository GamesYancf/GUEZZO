// Script para interação da landing page

// Menu toggle para mobile
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    menuToggle.classList.toggle('open');
  });
}

// Fechar menu ao clicar em um link (mobile)
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      menuToggle.classList.remove('open');
    }
  });
});

// Feedback de envio do formulário
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name') || 'Cliente';
    const email = formData.get('email') || '';
    const message = formData.get('message') || '';

    // Monta um mailto como fallback
    const subject = encodeURIComponent(`Contato via Landing Page - ${name}`);
    const body = encodeURIComponent(`Nome: ${name}\nEmail: ${email}\n\nMensagem:\n${message}`);

    // Tenta abrir o email padrão do usuário
    window.location.href = `mailto:?subject=${subject}&body=${body}`;

    // Exibe confirmação visual simples
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.textContent = 'Enviado!';
      submitBtn.disabled = true;
      setTimeout(() => {
        submitBtn.textContent = 'Enviar Mensagem';
        submitBtn.disabled = false;
        contactForm.reset();
      }, 2500);
    }
  });
}

// Verifica links do Instagram e WhatsApp e alerta se ainda estiverem vazios
const instagramBtn = document.querySelector('.social-btn.instagram');
const whatsappBtn = document.querySelector('.social-btn.whatsapp');

if (instagramBtn) {
  instagramBtn.addEventListener('click', (e) => {
    const href = instagramBtn.getAttribute('href');
    if (!href || href === 'https://www.instagram.com/' || href.trim() === '') {
      e.preventDefault();
      alert('Link do Instagram não configurado. Abra o arquivo index.html e insira o link do Instagram no elemento correspondente.');
    }
  });
}

if (whatsappBtn) {
  whatsappBtn.addEventListener('click', (e) => {
    const href = whatsappBtn.getAttribute('href');
    if (!href || href === 'https://wa.me/' || href.trim() === '') {
      e.preventDefault();
      alert('Número do WhatsApp não configurado. Abra o arquivo index.html e insira o número no formato https://wa.me/5591XXXXXXXX.');
    }
  });
}

// Renderiza a galeria a partir de um array de objetos
function renderGalleryFromArray(items) {
  const gallery = document.getElementById('gallery');
  if (!gallery) return;
  if (!Array.isArray(items)) return;

  gallery.innerHTML = '';
  items.forEach(item => {
    const wrap = document.createElement('div');
    wrap.className = 'gallery-item';

    const img = document.createElement('img');
    img.className = 'gallery-image';
    img.src = item.src || '';
    img.alt = item.alt || item.caption || '';
    if (item.width) img.width = item.width;
    if (item.height) img.height = item.height;

    const caption = document.createElement('p');
    caption.className = 'gallery-caption';
    caption.textContent = item.caption || '';

    wrap.appendChild(img);
    wrap.appendChild(caption);
    gallery.appendChild(wrap);
  });
}

// Tenta carregar o JSON em assets/data/gallery.json; se falhar, usa galleryConfig (se existir)
async function loadAndRenderGallery() {
  const jsonUrl = 'assets/data/gallery.json';
  try {
    const res = await fetch(jsonUrl, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      renderGalleryFromArray(data);
      return;
    }
  } catch (e) {
    // fetch pode falhar em file:// — fallback adiante
  }

  if (typeof galleryConfig !== 'undefined' && Array.isArray(galleryConfig)) {
    renderGalleryFromArray(galleryConfig);
  }
}

// Executa a carga e renderização
loadAndRenderGallery();
