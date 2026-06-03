(function () {
  'use strict';

  const signupForm = document.getElementById('signupForm');
  if (!signupForm) {
    // Login-only page bootstrap still needs login handler below
    attachLoginHandler();
    attachSlideshow();
    handleTabParam();
    return;
  }

  const staffFields = document.getElementById('staffFields');
  const strengthBar = document.getElementById('strengthBar');
  const strengthLabel = document.getElementById('strengthLabel');
  const signupPass = document.getElementById('signupPass');
  const signupConfirm = document.getElementById('signupConfirm');
  const authSuccess = document.getElementById('authSuccess');
  const authFormsWrap = document.getElementById('authFormsWrap');

  let selectedRole = 'guest';

  document.querySelectorAll('.role-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.role-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedRole = opt.dataset.role;
      staffFields?.classList.toggle('visible', selectedRole === 'staff' || selectedRole === 'admin');
    });
  });

  document.querySelectorAll('.password-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling || btn.parentElement.querySelector('input');
      if (!input) return;
      const isPass = input.type === 'password';
      input.type = isPass ? 'text' : 'password';
      btn.textContent = isPass ? '🙈' : '👁️';
    });
  });

  function checkStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  }

  signupPass?.addEventListener('input', () => {
    const score = checkStrength(signupPass.value);
    const widths = ['0%', '20%', '40%', '60%', '80%', '100%'];
    const colors = ['#E11D48', '#F59E0B', '#F59E0B', '#00D4AA', '#00D4AA', '#00B894'];
    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    if (strengthBar) {
      strengthBar.style.width = widths[score];
      strengthBar.style.background = colors[score];
    }
    if (strengthLabel) strengthLabel.textContent = labels[score] || 'Enter a password';
  });

  function setError(id, msg) {
    const group = document.getElementById(id)?.closest('.form-group');
    if (!group) return;
    group.classList.add('has-error');
    const err = group.querySelector('.form-error');
    if (err) err.textContent = msg;
  }

  function clearErrors(form) {
    form.querySelectorAll('.form-group').forEach(g => {
      g.classList.remove('has-error');
    });
  }

  // Password must have: 8+ chars, uppercase, lowercase, digit, special char
  function validatePassword(pass) {
    if (pass.length < 8) return 'Password must be at least 8 characters.';
    if (!/[A-Z]/.test(pass)) return 'Password must contain at least one uppercase letter.';
    if (!/[a-z]/.test(pass)) return 'Password must contain at least one lowercase letter.';
    if (!/[0-9]/.test(pass)) return 'Password must contain at least one number.';
    if (!/[^A-Za-z0-9]/.test(pass)) return 'Password must contain at least one special character (e.g. @, #, !).';
    return null;
  }

  // Block non-alpha keystrokes on name fields
  document.querySelectorAll('#signupFirst, #signupLast').forEach(input => {
    input.addEventListener('keypress', e => {
      if (!/[A-Za-z]/.test(e.key)) e.preventDefault();
    });
    input.addEventListener('input', () => {
      input.value = input.value.replace(/[^A-Za-z]/g, '');
    });
  });

  // Phone: only digits, max 10
  document.querySelectorAll('#signupPhone, #bookPhone').forEach(input => {
    input.addEventListener('input', () => {
      input.value = input.value.replace(/\D/g, '').slice(0, 10);
    });
  });

  // Email: must be @gmail.com
  const GMAIL_REGEX = /^[A-Za-z][A-Za-z0-9._%+-]*@gmail\.com$/;

  function validateSignup() {
    clearErrors(signupForm);
    let valid = true;

    const first = document.getElementById('signupFirst')?.value.trim();
    const last = document.getElementById('signupLast')?.value.trim();
    const email = document.getElementById('signupEmail')?.value.trim();
    const phone = document.getElementById('signupPhone')?.value.trim();
    const country = document.getElementById('signupCountry')?.value;
    const pass = signupPass?.value || '';
    const confirm = signupConfirm?.value || '';
    const terms = document.getElementById('signupTerms')?.checked;

    if (!first) {
      setError('signupFirst', 'Please enter your first name.'); valid = false;
    } else if (!/^[A-Za-z]+$/.test(first)) {
      setError('signupFirst', 'First name must contain only alphabetic characters.'); valid = false;
    }

    if (!last) {
      setError('signupLast', 'Please enter your last name.'); valid = false;
    } else if (!/^[A-Za-z]+$/.test(last)) {
      setError('signupLast', 'Last name must contain only alphabetic characters.'); valid = false;
    }

    if (!email) {
      setError('signupEmail', 'Please enter your email address.'); valid = false;
    } else if (!GMAIL_REGEX.test(email)) {
      setError('signupEmail', 'Email must be a valid @gmail.com address.'); valid = false;
    }

    if (!phone) {
      setError('signupPhone', 'Please enter your mobile number.'); valid = false;
    } else if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
      setError('signupPhone', 'Phone must be exactly 10 digits.'); valid = false;
    }

    if (!country) {
      setError('signupCountry', 'Please select your country.'); valid = false;
    }

    const passError = validatePassword(pass);
    if (passError) {
      setError('signupPass', passError); valid = false;
    }

    if (!confirm) {
      setError('signupConfirm', 'Please confirm your password.'); valid = false;
    } else if (pass !== confirm) {
      setError('signupConfirm', 'Passwords do not match.'); valid = false;
    }

    if (!terms) {
      window.showToast?.('Please accept the Terms & Privacy Policy');
      valid = false;
    }

    return valid;
  }

  signupForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateSignup()) return;

    const user = {
      first: document.getElementById('signupFirst').value.trim(),
      last: document.getElementById('signupLast').value.trim(),
      email: document.getElementById('signupEmail').value.trim(),
      role: 'guest',
      created: new Date().toISOString()
    };

    try {
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('neonpalms_user', JSON.stringify(user));
    } catch (_) {}

    if (authFormsWrap) authFormsWrap.style.display = 'none';
    if (authSuccess) {
      authSuccess.classList.add('visible');
      document.getElementById('successName').textContent = user.first;
    }
    window.showToast?.('Account created successfully! Please sign in to continue.');

    setTimeout(() => {
      // Switch to the sign-in tab instead of going to dashboard
      document.querySelector('[data-tab="panel-login"]').click();
      if (authFormsWrap) authFormsWrap.style.display = 'block';
      if (authSuccess) authSuccess.classList.remove('visible');
    }, 2500);
  });

  attachLoginHandler();
  attachSlideshow();
  handleTabParam();

  function attachLoginHandler() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', e => {
      e.preventDefault();

      // Clear any previous errors
      loginForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));

      const emailEl = document.getElementById('loginEmail');
      const passEl = document.getElementById('loginPass');
      const email = emailEl?.value.trim() || '';
      const pass = passEl?.value || '';
      let valid = true;

      if (!email) {
        const g = emailEl?.closest('.form-group');
        if (g) { g.classList.add('has-error'); g.querySelector('.form-error').textContent = 'Please enter your email address.'; }
        valid = false;
      } else if (!GMAIL_REGEX.test(email)) {
        const g = emailEl?.closest('.form-group');
        if (g) { g.classList.add('has-error'); g.querySelector('.form-error').textContent = 'Email must be a valid @gmail.com address.'; }
        valid = false;
      }

      if (!pass) {
        const g = passEl?.closest('.form-group');
        if (g) { g.classList.add('has-error'); g.querySelector('.form-error').textContent = 'Please enter your password.'; }
        valid = false;
      } else {
        const passError = validatePassword(pass);
        if (passError) {
          const g = passEl?.closest('.form-group');
          if (g) { g.classList.add('has-error'); g.querySelector('.form-error').textContent = passError; }
          valid = false;
        }
      }

      if (!valid) return;

      try {
        localStorage.setItem('neonpalms_logged_in', 'true');
        const stored = localStorage.getItem('neonpalms_user');
        let userObj = stored ? JSON.parse(stored) : { first: 'Guest', last: 'User', email };
        userObj.role = selectedRole;
        localStorage.setItem('neonpalms_user', JSON.stringify(userObj));
      } catch (_) {}
      window.showToast?.('Welcome back! Redirecting…');
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 1200);
    });
  }

  function attachSlideshow() {
    const slides = document.querySelectorAll('.auth-slide');
    const dots = document.querySelectorAll('.auth-dot');
    let slideIndex = 0;
    if (slides.length) {
      setInterval(() => {
        slides[slideIndex]?.classList.remove('active');
        dots[slideIndex]?.classList.remove('active');
        slideIndex = (slideIndex + 1) % slides.length;
        slides[slideIndex]?.classList.add('active');
        dots[slideIndex]?.classList.add('active');
      }, 5000);
      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
          slides[slideIndex]?.classList.remove('active');
          dots[slideIndex]?.classList.remove('active');
          slideIndex = i;
          slides[slideIndex]?.classList.add('active');
          dots[slideIndex]?.classList.add('active');
        });
      });
    }
  }

  function handleTabParam() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'signup') {
      document.querySelector('[data-tab="panel-signup"]')?.click();
    }
  }
})();
