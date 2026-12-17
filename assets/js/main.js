/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== CHANGE BACKGROUND HEADER ===============*/
const scrollHeader = () =>{
    const header = document.getElementById('header')
    // When the scroll is greater than 50 viewport height, add the scroll-header class to the header tag
    this.scrollY >= 50 ? header.classList.add('scroll-header') 
                       : header.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

/*=============== SHADOW HEADER ===============*/
const shadowHeader = () =>{
    const header = document.getElementById('header')
    // When the scroll is greater than 50 viewport height, add the shadow-header class to the header tag
    this.scrollY >= 50 ? header.classList.add('shadow-header') 
                       : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)

/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () =>{
	const scrollUp = document.getElementById('scroll-up')
    // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup class
	this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
						: scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')
    
const scrollActive = () =>{
  // Si se accede a la sección Suscríbete, conservar su selección azul
  // durante el resto de la navegación por la página principal.
  const subscribeLink = document.querySelector('.nav__menu a[href="#join"]');
  if (document.getElementById('join') && window.location.hash === '#join' && subscribeLink) {
    document.querySelectorAll('.nav__menu .nav__link').forEach(link => link.classList.remove('active-link'));
    subscribeLink.classList.add('active-link');
    return;
  }
  // En Nosotros, mantener el enlace activo incluso al desplazarse hasta el footer.
  if (document.getElementById('nosotros')) return;
  	const scrollDown = window.scrollY

	sections.forEach(current =>{
		const sectionHeight = current.offsetHeight,
			  sectionTop = current.offsetTop - 58,
			  sectionId = current.getAttribute('id'),
			  sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

		if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
			sectionsClass?.classList.add('active-link')
		}else{
			sectionsClass?.classList.remove('active-link')
		}                                                    
	})
}
window.addEventListener('scroll', scrollActive)
window.addEventListener('hashchange', scrollActive)
scrollActive()

/*=============== DARK LIGHT THEME ===============*/ 
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'ri-sun-line'

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line'

// We validate if the user previously chose a topic
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  if (themeButton) themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme)
}

// Activate / deactivate the theme manually with the button
themeButton?.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})

/*=============== SCROLL REVEAL ANIMATION ===============*/
// Las animaciones son opcionales: nunca deben impedir que funcione el carrito.
if (typeof window.ScrollReveal === 'function') {
  try {
    const sr = window.ScrollReveal({
      origin: 'top',
      distance: '60px',
      duration: 2500,
      delay: 400,
    });
    sr.reveal('.home__data, .join__container, .footer');
    sr.reveal('.home__img', { origin: 'bottom' });
    sr.reveal('.enjoy__card', { interval: 100 });
    // En productos.html, las tarjetas aparecen sin efecto ScrollReveal.
    if (!document.getElementById('productos')) {
      sr.reveal('.popular__card', { interval: 100 });
    }
    sr.reveal('.enjoy .section__title');
    sr.reveal('.about__data', { origin: 'right' });
    sr.reveal('.about__img', { origin: 'left' });

    // Animaciones específicas de la página Nosotros.
    if (document.getElementById('nosotros')) {
      sr.reveal('.about-page__copy', { origin: 'left' });
      sr.reveal('.about-page__hero-image', { origin: 'right', delay: 200 });
      sr.reveal('.about-page__story-image', { origin: 'left' });
      sr.reveal('.about-page__story-copy', { origin: 'right' });
      sr.reveal('.about-page__section-heading', { origin: 'top' });
      sr.reveal('.about-page__card', { interval: 150, origin: 'bottom' });
      sr.reveal('.about-page__values-grid article', { interval: 120, origin: 'bottom' });
      sr.reveal('.about-page__cta', { origin: 'bottom' });
    }
  } catch (error) {
    console.warn('ScrollReveal no pudo inicializarse; el sitio continúa funcionando.', error);
  }
}

/*=============== FRUTOM SHOPPING CART ===============*/
(() => {
  const panel = document.getElementById('cart-panel');
  const overlay = document.getElementById('cart-overlay');
  const openButton = document.getElementById('cart-open');
  const clearButton = document.getElementById('cart-clear');
  const closeButton = document.getElementById('cart-close');
  const itemsElement = document.getElementById('cart-items');
  const countElement = document.getElementById('cart-count');
  const titleCount = document.getElementById('cart-count-title');
  const subtotalElement = document.getElementById('cart-subtotal');
  const totalElement = document.getElementById('cart-total');
  const itbisElement = document.getElementById('cart-itbis');
  if (!panel || !overlay || !itemsElement) return;

  const storageKey = 'frutom-shopping-cart-v1';
  let cart = [];
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) cart = saved.filter(item =>
      item && typeof item.name === 'string' && Number.isFinite(item.price) &&
      Number.isInteger(item.quantity) && item.quantity > 0
    );
  } catch (_) { cart = []; }

  const money = amount => new Intl.NumberFormat('es-DO', {
    style: 'currency', currency: 'DOP', maximumFractionDigits: 0
  }).format(amount);

  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch (_) {}
  };
  const setOpen = open => {
    panel.classList.toggle('is-open', open);
    overlay.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', String(!open));
    overlay.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  const render = () => {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    // Las frutas frescas y sin procesar vendidas en FruTom están exentas de ITBIS en RD.
    const itbis = 0;
    const total = subtotal + itbis;
    countElement.textContent = count;
    titleCount.textContent = '(' + count + ')';
    subtotalElement.textContent = money(subtotal);
    if (itbisElement) itbisElement.textContent = money(itbis);
    totalElement.textContent = money(total);
    if (clearButton) clearButton.disabled = cart.length === 0;
    if (!cart.length) {
      itemsElement.innerHTML = '<p class="cart-empty">Tu carrito está vacío. ¡Agrega tus frutas favoritas!</p>';
      return;
    }
    itemsElement.innerHTML = cart.map((item, index) => `
      <article class="cart-item">
        <div><h3>${item.name}</h3><span class="cart-item-price">${money(item.price * item.quantity)}</span></div>
        <div class="cart-qty">
          <button type="button" data-cart-action="minus" data-index="${index}" aria-label="Restar">−</button>
          <strong>${item.quantity}</strong>
          <button type="button" data-cart-action="plus" data-index="${index}" aria-label="Sumar">+</button>
          <button class="cart-remove" type="button" data-cart-action="remove" data-index="${index}" aria-label="Quitar ${item.name}" title="Quitar producto"><i class="ri-delete-bin-line" aria-hidden="true"></i></button>
        </div>
      </article>`).join('');
  };

  openButton?.addEventListener('click', () => setOpen(true));
  closeButton?.addEventListener('click', () => setOpen(false));
  clearButton?.addEventListener('click', () => {
    if (!cart.length) return;
    if (!window.confirm('¿Seguro que deseas eliminar todos los productos del carrito?')) return;
    cart = [];
    save();
    render();
  });
  overlay.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setOpen(false);
  });

  // Delegación de eventos: funciona incluso si los botones se vuelven a renderizar.
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-add-to-cart]');
    if (!button) return;
    event.preventDefault();

    const card = button.closest('.popular__card');
    const name = card?.querySelector('.popular__title')?.textContent.trim();
    const rawPrice = card?.querySelector('.popular__price')?.textContent || '';
    const price = Number(rawPrice.replace(/[^0-9,.-]/g, '').replace(',', '.'));

    if (!name || !Number.isFinite(price) || price <= 0) {
      alert('No se pudo agregar este producto. Inténtalo nuevamente.');
      return;
    }

    const requestedQuantity = Math.max(1, Math.min(99, Number.parseInt(button.dataset.quantity || '1', 10) || 1));
    const existing = cart.find(item => item.name === name);
    if (existing) existing.quantity += requestedQuantity;
    else cart.push({ name, price, quantity: requestedQuantity });
    delete button.dataset.quantity;

    save();
    render();
    // El producto se agrega en segundo plano; el carrito solo se abre al pulsar su icono.

    const icon = button.querySelector('i');
    if (icon) {
      icon.classList.remove('ri-add-line');
      icon.classList.add('ri-check-line');
      window.setTimeout(() => {
        icon.classList.remove('ri-check-line');
        icon.classList.add('ri-add-line');
      }, 850);
    }
  });

  itemsElement.addEventListener('click', event => {
    const button = event.target.closest('[data-cart-action]');
    if (!button) return;
    const index = Number(button.dataset.index);
    const item = cart[index];
    if (!item) return;
    if (button.dataset.cartAction === 'plus') item.quantity += 1;
    if (button.dataset.cartAction === 'minus') item.quantity -= 1;
    if (button.dataset.cartAction === 'remove' || item.quantity <= 0) cart.splice(index, 1);
    save(); render();
  });

  const phoneInput = document.getElementById('customer-phone');
  const getPhoneDigits = value => value.replace(/\D/g, '').slice(0, 10);
  const formatDominicanPhone = digits => {
    if (!digits.length) return '';
    if (digits.length <= 3) return '(' + digits;
    if (digits.length <= 6) return '(' + digits.slice(0, 3) + ') ' + digits.slice(3);
    return '(' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + '-' + digits.slice(6);
  };
  phoneInput?.addEventListener('input', () => {
    const digits = getPhoneDigits(phoneInput.value);
    phoneInput.value = formatDominicanPhone(digits);
  });

  document.getElementById('checkout-whatsapp')?.addEventListener('click', () => {
    if (!cart.length) { alert('Agrega productos al carrito antes de realizar el pedido.'); return; }
    const customer = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const address = document.getElementById('customer-address').value.trim();
    const note = document.getElementById('customer-note').value.trim();
    const payment = document.querySelector('input[name="payment-method"]:checked')?.value || 'contra-entrega';
    const phoneDigits = getPhoneDigits(phone);
    if (phoneDigits.length !== 10 || !/^(809|829|849)/.test(phoneDigits)) {
      alert('Introduce un teléfono válido de República Dominicana: 10 dígitos con código 809, 829 o 849.');
      phoneInput?.focus();
      return;
    }
    if (!customer || !phone || !address) {
      alert('Completa tu nombre, teléfono y dirección de entrega.');
      return;
    }
    if (payment === 'google-pay') {
      alert('Google Pay todavía está en preparación. No se ha realizado ningún cobro.');
      return;
    }
    const lines = cart.map((item, index) =>
      `${index + 1}. ${item.name}  |  ${item.quantity} x ${money(item.price)} = ${money(item.price * item.quantity)}`
    );
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const message = [
      '\u{1F343} *FRUTOM | NUEVO PEDIDO*',
      '━━━━━━━━━━━━━━━━━━',
      '',
      '\u{1F6D2} *DETALLE DEL PEDIDO*',
      ...lines,
      '',
      '━━━━━━━━━━━━━━━━━━',
      `Subtotal: ${money(total)}`,
      `ITBIS (frutas frescas exentas): ${money(0)}`,
      `\u{1F4B0} *TOTAL: ${money(total)}*`,
      '━━━━━━━━━━━━━━━━━━',
      '',
      '\u{1F464} *DATOS DEL CLIENTE*',
      `Nombre: ${customer}`,
      `Teléfono: ${formatDominicanPhone(phoneDigits)}`,
      '',
      '\u{1F69A} *DATOS DE ENTREGA*',
      `Dirección: ${address}`,
      note ? `Indicaciones: ${note}` : '',
      '',
      '\u{1F4B3} *MÉTODO DE PAGO*',
      'Pago al recibir',
      '',
      '\u{2705} Pedido preparado desde la tienda FruTom.',
      'El pago no se ha realizado en línea.'
    ].filter(Boolean).join('\n');
    window.open('https://wa.me/18496576065?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  });

  render();
})();


/*=============== FRUTOM PRODUCT QUICK VIEW ===============*/
(() => {
  const dialog = document.getElementById('fruit-modal');
  const overlay = document.getElementById('fruit-modal-overlay');
  if (!dialog || !overlay) return;
  const details = {
    'manzana': { description: 'Fruta de pulpa crujiente y sabor dulce o ligeramente ácido. Ideal para consumir fresca o añadir a ensaladas.', benefits: 'Aporta fibra y vitamina C.', storage: 'Guárdala en un lugar fresco o en el refrigerador.' },
    'sandía': { description: 'Fruta jugosa y refrescante, de pulpa dulce y alto contenido de agua. Perfecta para disfrutar fría.', benefits: 'Contribuye a la hidratación y aporta vitaminas A y C.', storage: 'Refrigérala una vez cortada y mantenla cubierta.' },
    'piña': { description: 'Fruta tropical de sabor dulce con un toque ácido y aroma característico.', benefits: 'Contiene vitamina C y bromelina.', storage: 'Conserva la pieza entera en un lugar fresco; después de cortarla, refrigérala.' },
    'banana': { description: 'Fruta suave y dulce, práctica para consumir como merienda o acompañar desayunos.', benefits: 'Aporta potasio, vitamina B6 y fibra.', storage: 'Déjala madurar a temperatura ambiente; refrigérala cuando esté madura.' },
    'fresas': { description: 'Pequeñas frutas de color rojo, aroma agradable y sabor dulce con notas ligeramente ácidas.', benefits: 'Aportan vitamina C, fibra y antioxidantes.', storage: 'Refrigéralas sin lavar y lávalas justo antes de consumir.' },
    'mango': { description: 'Fruta tropical de pulpa aromática, textura suave y sabor dulce.', benefits: 'Aporta vitaminas A y C.', storage: 'Deja madurar a temperatura ambiente; una vez maduro, refrigéralo.' }
  };
  const close = () => {
    dialog.classList.remove('is-visible'); overlay.classList.remove('is-visible');
    dialog.setAttribute('aria-hidden', 'true'); overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  const open = card => {
    const name = card.querySelector('.popular__title')?.textContent.trim() || '';
    const subtitle = card.querySelector('.popular__subtitle')?.textContent.trim() || 'Fruta fresca';
    const price = card.querySelector('.popular__price')?.textContent.trim() || '';
    const image = card.querySelector('.popular__img');
    const info = details[name.toLocaleLowerCase('es')] || { description: 'Una opción fresca para disfrutar en cualquier momento del día.', benefits: 'Parte de una alimentación variada y equilibrada.', storage: 'Conserva según su madurez y refrigera después de cortar.' };
    document.getElementById('fruit-modal-title').textContent = name;
    document.getElementById('fruit-modal-subtitle').textContent = subtitle;
    document.getElementById('fruit-modal-price').textContent = price;
    document.getElementById('fruit-modal-description').textContent = info.description;
    document.getElementById('fruit-modal-benefits').textContent = info.benefits;
    document.getElementById('fruit-modal-storage').textContent = info.storage;
    const modalImage = document.getElementById('fruit-modal-image');
    const gallery = document.getElementById('fruit-modal-gallery');
    const fruitPhotos = {
      "manzana": [
            "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=900&q=85"
      ],
      "sandía": [
            "https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=900&q=85"
      ],
      "piña": [
            "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1550828520-4cb496926fc9?auto=format&fit=crop&w=900&q=85"
      ],
      "banana": [
            "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=900&q=85"
      ],
      "fresas": [
            "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1543528176-61b239e7d4d4?auto=format&fit=crop&w=900&q=85"
      ],
      "mango": [
            "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1605027990121-3b7c4a9c2f5a?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1582655299221-2b6bffb1a7b5?auto=format&fit=crop&w=900&q=85"
      ]
};
    // La imagen principal comienza con la foto original de la tarjeta.
    const originalMainSrc = image?.getAttribute('src') || '';
    modalImage.src = originalMainSrc;
    modalImage.alt = name;
    const extraPhotos = fruitPhotos[name.toLocaleLowerCase('es')] || [];
    if (gallery) {
      gallery.innerHTML = extraPhotos.map((src, index) =>
        '<span class="fruit-modal-thumb" tabindex="0" role="img" aria-label="Ver foto adicional ' + (index + 1) + ' de ' + name + '"><img src="' + src + '" alt="' + name + ' - foto adicional ' + (index + 1) + '" loading="lazy"></span>'
      ).join('');

      // Cambiar la imagen principal al pasar el mouse por cada miniatura.
      // Fundido suave al cambiar entre la imagen principal y las miniaturas.
      modalImage.style.transition = 'opacity 260ms ease-in-out';
      const fadeToImage = (src, alt) => {
        if (!src || modalImage.src === src) return;
        modalImage.style.opacity = '0.35';
        const nextImage = new Image();
        nextImage.onload = () => {
          modalImage.src = src;
          modalImage.alt = alt;
          requestAnimationFrame(() => { modalImage.style.opacity = '1'; });
        };
        nextImage.onerror = () => { modalImage.style.opacity = '1'; };
        nextImage.src = src;
      };
      const showThumb = thumb => {
        const thumbImage = thumb?.querySelector('img');
        if (!thumbImage) return;
        fadeToImage(thumbImage.src, thumbImage.alt);
      };
      const restoreMain = () => fadeToImage(originalMainSrc, name);
      gallery.querySelectorAll('.fruit-modal-thumb').forEach(thumb => {
        thumb.addEventListener('mouseenter', () => showThumb(thumb));
        thumb.addEventListener('mouseleave', restoreMain);
        thumb.addEventListener('focus', () => showThumb(thumb));
        thumb.addEventListener('blur', restoreMain);
      });
    }
    const quantityInput = document.getElementById('fruit-qty-value');
    const normalizeQuantity = () => {
      const value = Math.max(1, Math.min(99, Number.parseInt(quantityInput.value, 10) || 1));
      quantityInput.value = value;
      return value;
    };
    quantityInput.value = '1';
    document.getElementById('fruit-qty-minus').onclick = () => {
      quantityInput.value = Math.max(1, normalizeQuantity() - 1);
    };
    document.getElementById('fruit-qty-plus').onclick = () => {
      quantityInput.value = Math.min(99, normalizeQuantity() + 1);
    };
    quantityInput.onchange = normalizeQuantity;
    document.getElementById('fruit-modal-add').onclick = () => {
      const addButton = card.querySelector('[data-add-to-cart]');
      if (addButton) {
        addButton.dataset.quantity = String(normalizeQuantity());
        addButton.click();
      }
      close();
    };
    dialog.classList.add('is-visible'); overlay.classList.add('is-visible');
    dialog.setAttribute('aria-hidden', 'false'); overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('fruit-modal-close').focus();
  };
  document.querySelectorAll('.popular__card').forEach(card => {
    card.classList.add('popular__card-clickable');
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Ver información de ' + (card.querySelector('.popular__title')?.textContent.trim() || 'fruta'));
    card.addEventListener('click', event => {
      if (event.target.closest('[data-add-to-cart]')) return;
      open(card);
    });
    card.addEventListener('keydown', event => {
      if ((event.key === 'Enter' || event.key === ' ') && event.target === card) { event.preventDefault(); open(card); }
    });
  });
  document.getElementById('fruit-modal-close')?.addEventListener('click', close);
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog.classList.contains('is-visible')) close(); });
})();


/*=============== FRUTOM NEWSLETTER / BREVO ===============*/
(() => {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  const emailInput = document.getElementById('newsletter-email');
  const button = document.getElementById('newsletter-submit');
  const status = document.getElementById('newsletter-status');

  // No mostrar mensajes de estado, éxito, error ni validación del navegador.
  if (status) {
    status.textContent = '';
    status.hidden = true;
    status.setAttribute('aria-hidden', 'true');
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!emailInput.checkValidity()) return;

    button.disabled = true;
    if (status) status.textContent = '';

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailInput.value.trim(),
          website: form.elements.website.value
        })
      });
      if (!response.ok) throw new Error('Subscription failed');
      form.reset();
    } catch (_) {
      // Se mantiene silencioso: no mostrar mensajes al visitante.
    } finally {
      button.disabled = false;
      if (status) status.textContent = '';
    }
  });
})();