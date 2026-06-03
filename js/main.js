(function () {
  'use strict';

  const navPill = document.getElementById('navPill');
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  const bookingForm = document.getElementById('bookingForm');
  const contactForm = document.getElementById('contactForm');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const bookForm = document.getElementById('bookForm');
  const liveBannerClose = document.getElementById('liveBannerClose');
  const floatBook = document.getElementById('floatBook');
  const toast = document.getElementById('toast');

  window.showToast = function (msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  };

  window.goBack = function () {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = 'index.html';
    }
  };

  window.addEventListener('scroll', () => {
    if (navPill) navPill.classList.toggle('scrolled', window.scrollY > 40);
    if (floatBook) floatBook.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });

  function openMenu() {
    mobileMenu?.classList.add('open');
    mobileMenu?.setAttribute('aria-hidden', 'false');
    navToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    mobileMenu?.classList.remove('open');
    mobileMenu?.setAttribute('aria-hidden', 'true');
    navToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  navToggle?.addEventListener('click', openMenu);
  mobileClose?.addEventListener('click', closeMenu);
  mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  mobileMenu?.addEventListener('click', e => { if (e.target === mobileMenu) closeMenu(); });
  const checkin = document.getElementById('checkin');
  const checkout = document.getElementById('checkout');
  const bookCheckin = document.getElementById('bookCheckin');
  const bookCheckout = document.getElementById('bookCheckout');
  
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const fmt = d => d.toISOString().split('T')[0];
  
  // Initialize home page checkin/checkout
  if (checkin && checkout) {
    checkin.min = fmt(today);
    checkout.min = fmt(tomorrow);
    if (!checkin.value) checkin.value = fmt(today);
    if (!checkout.value) checkout.value = fmt(tomorrow);
    checkin.addEventListener('change', () => {
      const ci = new Date(checkin.value);
      const co = new Date(ci);
      co.setDate(co.getDate() + 1);
      checkout.min = fmt(co);
      if (new Date(checkout.value) <= ci) checkout.value = fmt(co);
    });
  }
  
  // Initialize book page checkin/checkout
  if (bookCheckin && bookCheckout) {
    bookCheckin.min = fmt(today);
    bookCheckout.min = fmt(tomorrow);
    if (!bookCheckin.value) bookCheckin.value = fmt(today);
    if (!bookCheckout.value) bookCheckout.value = fmt(tomorrow);
    bookCheckin.addEventListener('change', () => {
      const ci = new Date(bookCheckin.value);
      const co = new Date(ci);
      co.setDate(co.getDate() + 1);
      bookCheckout.min = fmt(co);
      if (new Date(bookCheckout.value) <= ci) bookCheckout.value = fmt(co);
    });
  }

  bookingForm?.addEventListener('submit', e => {
    e.preventDefault();
    const params = new URLSearchParams({
      checkin: checkin?.value || '',
      checkout: checkout?.value || '',
      guests: document.getElementById('guests')?.value || '2'
    });
    window.location.href = `book.html?${params}`;
  });

  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateContactForm()) return;
    showToast('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
  });

  // Restrict name input to letters only on contact form
  const nameInput = document.getElementById('name');
  nameInput?.addEventListener('input', () => {
    nameInput.value = nameInput.value.replace(/[^A-Za-z]/g, '');
  });

  function setFieldError(field, message) {
    const group = field?.closest('.form-group');
    if (!group) return;
    group.classList.add('has-error');
    let error = group.querySelector('.form-error');
    if (!error) {
      error = document.createElement('div');
      error.className = 'form-error';
      group.appendChild(error);
    }
    error.textContent = message;
  }

  function clearFormErrors(form) {
    form?.querySelectorAll('.form-group').forEach(group => {
      group.classList.remove('has-error');
      const error = group.querySelector('.form-error');
      if (error) error.textContent = '';
    });
  }

  function validateContactForm() {
    if (!contactForm) return true;
    clearFormErrors(contactForm);

    const name = document.getElementById('name');
    const phone = document.getElementById('phone');
    const email = document.getElementById('email');
    const pincode = document.getElementById('pincode');
    const message = document.getElementById('message');
    let valid = true;

    const nameValue = name?.value.trim() || '';
    const phoneValue = phone?.value.trim() || '';
    const emailValue = email?.value.trim() || '';
    const pincodeValue = pincode?.value.trim() || '';
    const messageValue = message?.value.trim() || '';
    const emailRegex = /^[A-Za-z][A-Za-z0-9._%+-]*@gmail\.com$/;

    if (!nameValue) {
      setFieldError(name, 'Please enter your full name.');
      valid = false;
    } else if (!/^[A-Za-z]+$/.test(nameValue)) {
      setFieldError(name, 'Name must contain only letters.');
      valid = false;
    }

    if (!phoneValue) {
      setFieldError(phone, 'Please enter your mobile number.');
      valid = false;
    } else if (!/^\d{10}$/.test(phoneValue)) {
      setFieldError(phone, 'Phone must be exactly 10 digits.');
      valid = false;
    }

    if (!emailValue) {
      setFieldError(email, 'Please enter your email address.');
      valid = false;
    } else if (!emailRegex.test(emailValue)) {
      setFieldError(email, 'Email must be a valid @gmail.com address.');
      valid = false;
    }

    if (pincodeValue && !/^\d{6}$/.test(pincodeValue)) {
      setFieldError(pincode, 'Pincode must be exactly 6 digits.');
      valid = false;
    }

    if (!messageValue) {
      setFieldError(message, 'Please enter your message.');
      valid = false;
    } else if (messageValue.length < 10) {
      setFieldError(message, 'Message must be at least 10 characters.');
      valid = false;
    }

    if (!valid) showToast('Please fix the highlighted fields.');
    return valid;
  }

  contactForm?.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('input', () => {
      if (field.id === 'phone') {
        field.value = field.value.replace(/\D/g, '').slice(0, 10);
      }
      if (field.id === 'pincode') {
        field.value = field.value.replace(/\D/g, '').slice(0, 6);
      }
      const group = field.closest('.form-group');
      group?.classList.remove('has-error');
    });
  });

  document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.tagName === 'A' && btn.getAttribute('href')) return;
      showToast('Social login coming soon — please use email sign-in.');
    });
  });

  document.querySelectorAll('.room-book, .room-book-link').forEach(btn => {
    btn.addEventListener('click', () => {
      const room = btn.dataset.room || btn.closest('.room-card')?.querySelector('.room-name')?.textContent?.trim() || '';
      const slug = room.toLowerCase().replace(/\s+/g, '-');
      window.location.href = `book.html?room=${encodeURIComponent(slug)}`;
    });
  });

  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  liveBannerClose?.addEventListener('click', () => {
    document.getElementById('liveBanner')?.style && (document.getElementById('liveBanner').style.display = 'none');
  });

  const viewerEl = document.getElementById('viewerCount');
  if (viewerEl) {
    setInterval(() => {
      viewerEl.textContent = 38 + Math.floor(Math.random() * 25);
    }, 8000);
  }

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger').forEach((el, i) => {
    if (el.classList.contains('reveal') && !el.classList.contains('reveal-stagger')) {
      el.style.setProperty('--reveal-delay', `${(i % 6) * 0.08}s`);
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('reveal-stagger')) {
            entry.target.querySelectorAll(':scope > *').forEach((child, idx) => {
              child.style.transitionDelay = `${0.05 + idx * 0.07}s`;
            });
          }
          if (entry.target.classList.contains('stat-item')) animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    observer.observe(el);
  });

  function animateCounter(statItem) {
    const numEl = statItem.querySelector('.stat-num');
    if (!numEl || numEl.dataset.animated) return;
    const raw = numEl.textContent.trim();
    const match = raw.match(/^(\d+(?:\.\d+)?)(\+?)$/);
    if (!match) return;
    numEl.dataset.animated = '1';
    const target = parseFloat(match[1]);
    const suffix = match[2] || '';
    const isFloat = raw.includes('.');
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      numEl.textContent = (isFloat ? val.toFixed(1) : Math.round(val)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length > 1) {
    let slideIdx = 0;
    setInterval(() => {
      heroSlides[slideIdx].classList.remove('active');
      slideIdx = (slideIdx + 1) % heroSlides.length;
      heroSlides[slideIdx].classList.add('active');
    }, 5500);
  }

  document.querySelectorAll('.img-banner').forEach(banner => {
    const bg = banner.querySelector('.img-banner-bg');
    if (!bg) return;
    window.addEventListener('scroll', () => {
      const rect = banner.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh && rect.bottom > 0) {
        const offset = (rect.top + rect.height / 2 - vh / 2) * 0.08;
        bg.style.transform = `translateY(${offset}px) scale(1.05)`;
      }
    }, { passive: true });
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('[data-category]').forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';
      });
    });
  });

  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });

  document.querySelectorAll('.role-option').forEach(opt => {
    opt.addEventListener('click', () => {
      opt.closest('.role-select')?.querySelectorAll('.role-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });

  document.querySelectorAll('.room-select-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.room-select-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      updateBookSummary(card.dataset.name, card.dataset.price);
    });
  });

  function updateBookSummary(name, price) {
    const el = document.getElementById('summaryRoom');
    const priceEl = document.getElementById('summaryPrice');
    if (el) el.textContent = name || '—';
    if (priceEl) priceEl.textContent = price ? `₹${Number(price).toLocaleString('en-IN')}` : '—';
    const nights = calcNights();
    const total = document.getElementById('summaryTotal');
    if (total && price && nights) {
      total.textContent = `₹${(Number(price) * nights).toLocaleString('en-IN')}`;
    }
  }

  function calcNights() {
    const ci = document.getElementById('bookCheckin')?.value || checkin?.value;
    const co = document.getElementById('bookCheckout')?.value || checkout?.value;
    if (!ci || !co) return 1;
    return Math.max(1, Math.round((new Date(co) - new Date(ci)) / 86400000));
  }

  bookForm?.addEventListener('submit', e => {
    e.preventDefault();
    const selected = document.querySelector('.room-select-card.selected');
    if (!selected) {
      showToast('Please select a room to continue.');
      return;
    }

    const bookName = document.getElementById('bookName');
    const bookPhone = document.getElementById('bookPhone');
    const bookEmail = document.getElementById('bookEmail');
    let valid = true;

    const nameValue = bookName?.value.trim() || '';
    const phoneValue = bookPhone?.value.trim() || '';
    const emailValue = bookEmail?.value.trim() || '';
    const gmailRegex = /^[A-Za-z][A-Za-z0-9._%+-]*@gmail\.com$/;

    if (!nameValue) {
      setFieldError(bookName, 'Please enter your full name.');
      valid = false;
    } else if (!/^[A-Za-z]+$/.test(nameValue)) {
      setFieldError(bookName, 'Name must contain only letters.');
      valid = false;
    }

    if (!phoneValue) {
      setFieldError(bookPhone, 'Please enter your mobile number.');
      valid = false;
    } else if (!/^\d{10}$/.test(phoneValue)) {
      setFieldError(bookPhone, 'Phone must be exactly 10 digits.');
      valid = false;
    }

    if (!emailValue) {
      setFieldError(bookEmail, 'Please enter your email address.');
      valid = false;
    } else if (!gmailRegex.test(emailValue)) {
      setFieldError(bookEmail, 'Email must be a valid @gmail.com address.');
      valid = false;
    }

    if (!valid) {
      showToast('Please fix the highlighted fields.');
      return;
    }

    showToast('Booking confirmed! Check your email for details.');
    setTimeout(() => { window.location.href = 'index.html'; }, 2000);
  });

  const params = new URLSearchParams(window.location.search);
  const roomParam = params.get('room');
  if (roomParam) {
    const match = document.querySelector(`.room-select-card[data-slug="${roomParam}"]`);
    match?.click();
  }
  if (params.get('checkin') && document.getElementById('bookCheckin')) {
    document.getElementById('bookCheckin').value = params.get('checkin');
  }
  if (params.get('checkout') && document.getElementById('bookCheckout')) {
    document.getElementById('bookCheckout').value = params.get('checkout');
  }
  if (params.get('guests') && document.getElementById('bookGuests')) {
    document.getElementById('bookGuests').value = params.get('guests');
  }

  // Restrict bookName to letters only
  const bookNameInput = document.getElementById('bookName');
  bookNameInput?.addEventListener('input', () => {
    bookNameInput.value = bookNameInput.value.replace(/[^A-Za-z]/g, '');
  });

  ['bookCheckin', 'bookCheckout'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', () => {
      const selected = document.querySelector('.room-select-card.selected');
      if (selected) updateBookSummary(selected.dataset.name, selected.dataset.price);
    });
  });

  // Booking step navigation
  window.goToStep = function(stepNum) {
    // Validate step 1 before going to step 2
    if (stepNum === 2) {
      const bookCheckin = document.getElementById('bookCheckin');
      const bookCheckout = document.getElementById('bookCheckout');
      if (!bookCheckin?.value || !bookCheckout?.value) {
        showToast('Please select check-in and check-out dates.');
        return;
      }
      if (new Date(bookCheckout.value) <= new Date(bookCheckin.value)) {
        showToast('Check-out must be after check-in.');
        return;
      }
    }
    
    // Validate step 2 before going to step 3
    if (stepNum === 3) {
      const selected = document.querySelector('.room-select-card.selected');
      if (!selected) {
        showToast('Please select a room to continue.');
        return;
      }
    }
    
    // Hide all panels
    document.querySelectorAll('.book-step-panel').forEach(panel => {
      panel.style.display = 'none';
    });
    
    // Show target panel
    const targetPanel = document.querySelector(`.book-step-panel[data-step="${stepNum}"]`);
    if (targetPanel) targetPanel.style.display = 'block';
    
    // Update step indicators
    document.querySelectorAll('.book-step').forEach((step, idx) => {
      step.classList.toggle('active', idx < stepNum);
      step.classList.toggle('done', idx < stepNum - 1);
    });
  };
  
  // Make step indicators clickable
  document.querySelectorAll('.book-step').forEach((step, idx) => {
    step.style.cursor = 'pointer';
    step.addEventListener('click', () => {
      const stepNum = idx + 1;
      goToStep(stepNum);
    });
  });
  
  if (checkin && checkout && document.getElementById('bookCheckin') && !document.getElementById('bookCheckin').value) {
    document.getElementById('bookCheckin').value = checkin.value;
    document.getElementById('bookCheckout').value = checkout.value;
  }
})();
