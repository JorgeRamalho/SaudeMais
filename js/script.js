document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initHeroCarousel();
  initMasks();
  initCepLookup();
  initPlanSelection();
  initFormValidation();
  initLoginForm();
  initClientArea();
});

/* Hero Carousel */
function initHeroCarousel() {
  const hero = document.querySelector('.hero');
  const carousel = document.getElementById('heroCarousel');
  if (!hero || !carousel) return;

  const slides = carousel.querySelectorAll('.hero-slide');
  const controls = hero.querySelector('.hero-controls');
  const dots = hero.querySelectorAll('.hero-dot');
  const prevBtn = hero.querySelector('.hero-carousel-prev');
  const nextBtn = hero.querySelector('.hero-carousel-next');
  const cardTitle = document.getElementById('heroCardTitle');
  const cardSub = document.getElementById('heroCardSub');

  let current = 0;
  let autoplayTimer;
  const INTERVAL = 8000;

  function goTo(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
      dot.setAttribute('aria-selected', i === current);
    });

    const activeSlide = slides[current];
    if (cardTitle) cardTitle.textContent = activeSlide.dataset.caption || '';
    if (cardSub) cardSub.textContent = activeSlide.dataset.sub || '';
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAutoplay() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stopAutoplay();
    autoplayTimer = setInterval(next, INTERVAL);
  }

  function stopAutoplay() {
    clearInterval(autoplayTimer);
  }

  prevBtn.addEventListener('click', () => { prev(); startAutoplay(); });
  nextBtn.addEventListener('click', () => { next(); startAutoplay(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.index, 10));
      startAutoplay();
    });
  });

  hero.addEventListener('mouseenter', stopAutoplay);
  hero.addEventListener('mouseleave', startAutoplay);

  controls.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { prev(); startAutoplay(); }
    if (e.key === 'ArrowRight') { next(); startAutoplay(); }
  });

  startAutoplay();
}

/* Navigation */
function initNavigation() {
  const header = document.querySelector('.header');
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (!header || !toggle || !navLinks) return;

  const getScrollTop = () =>
    window.pageYOffset
    || document.documentElement.scrollTop
    || document.body.scrollTop
    || 0;

  const SCROLL_THRESHOLD = 40;

  const updateHeader = () => {
    header.classList.toggle('scrolled', getScrollTop() > SCROLL_THRESHOLD);
  };

  const entrarBtn = navLinks.querySelector('.btn-nav-entrar');
  const entrarForm = document.getElementById('formEntrar');

  const closeEntrar = () => {
    if (!entrarForm || entrarForm.hidden) return;
    entrarForm.hidden = true;
    entrarBtn?.setAttribute('aria-expanded', 'false');
  };

  const openEntrar = () => {
    if (!entrarForm) return;
    entrarForm.hidden = false;
    entrarBtn?.setAttribute('aria-expanded', 'true');
    const email = entrarForm.querySelector('#loginEmail');
    email?.focus({ preventScroll: true });
    if (window.matchMedia('(max-width: 768px)').matches && entrarBtn) {
      navLinks.scrollTop = Math.max(0, entrarBtn.offsetTop - 8);
    }
  };

  const closeMenu = () => {
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    closeEntrar();
  };

  const scrollToTarget = (target) => {
    if (target === header) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const top = target.getBoundingClientRect().top + getScrollTop() - header.offsetHeight;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: 'smooth',
    });
  };

  const onScroll = () => {
    updateHeader();
    if (navLinks.classList.contains('open')) closeMenu();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('scroll', onScroll, { passive: true });
  updateHeader();

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  if (entrarBtn && entrarForm) {
    entrarBtn.addEventListener('click', () => {
      if (localStorage.getItem('saudemais_token')) return;
      if (entrarForm.hidden) openEntrar();
      else closeEntrar();
    });

    document.addEventListener('click', (event) => {
      if (entrarForm.hidden) return;
      if (event.target.closest('.nav-entrar')) return;
      closeEntrar();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || entrarForm.hidden) return;
      closeEntrar();
      entrarBtn.focus();
    });

    entrarForm.querySelector('a[href="#cadastro"]')?.addEventListener('click', () => {
      closeEntrar();
      if (window.matchMedia('(max-width: 768px)').matches) {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    if (location.hash === '#entrar' && !localStorage.getItem('saudemais_token')) {
      openEntrar();
      if (window.matchMedia('(max-width: 768px)').matches) {
        navLinks.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
      }
    }
  }

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');

      if (href && href.startsWith('#') && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          event.preventDefault();
          closeMenu();
          scrollToTarget(target);
          return;
        }
      }

      closeMenu();
    });
  });
}

/* Input Masks */
function initMasks() {
  const cpf = document.getElementById('cpf');
  const telefone = document.getElementById('telefone');
  const cep = document.getElementById('cep');
  const nascimento = document.getElementById('nascimento');

  if (!cpf || !telefone || !cep || !nascimento) {
    bindPainelMasks();
    return;
  }

  cpf.addEventListener('input', (e) => {
    e.target.value = maskCPF(e.target.value);
  });

  nascimento.addEventListener('input', (e) => {
    e.target.value = maskBirthDate(e.target.value);
  });

  telefone.addEventListener('input', (e) => {
    e.target.value = maskPhone(e.target.value);
  });

  cep.addEventListener('input', (e) => {
    e.target.value = maskCEP(e.target.value);
  });

  bindPainelMasks();
}

function bindPainelMasks() {
  const painelTelefone = document.getElementById('painelTelefone');
  const painelCep = document.getElementById('painelCep');
  painelTelefone?.addEventListener('input', (e) => {
    e.target.value = maskPhone(e.target.value);
  });
  painelCep?.addEventListener('input', (e) => {
    e.target.value = maskCEP(e.target.value);
  });
}

function maskBirthDate(value) {
  const iso = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) return `${iso[3]}/${iso[2]}/${iso[1]}`;

  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function birthDateToIso(value) {
  const match = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return '';
  return `${match[3]}-${match[2]}-${match[1]}`;
}

function isValidBirthDate(value) {
  const match = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return false;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return date.getFullYear() === year
    && date.getMonth() === month - 1
    && date.getDate() === day
    && year >= 1900
    && date <= today;
}

function maskCPF(value) {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
    .slice(0, 14);
}

function maskPhone(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.length <= 10) {
    return digits
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d)/, '$1-$2')
      .slice(0, 14);
  }
  return digits
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2')
    .slice(0, 15);
}

function maskCEP(value) {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{5})(\d)/, '$1-$2')
    .slice(0, 9);
}

/* CEP Lookup via ViaCEP */
function initCepLookup() {
  const cepInput = document.getElementById('cep');
  if (!cepInput) {
    bindPainelCepLookup();
    return;
  }

  cepInput.addEventListener('blur', async () => {
    const cep = cepInput.value.replace(/\D/g, '');
    if (cep.length !== 8) return;

    try {
      const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await res.json();

      if (data.erro) return;

      document.getElementById('rua').value = data.logradouro || '';
      document.getElementById('bairro').value = data.bairro || '';
      document.getElementById('cidade').value = data.localidade || '';
      document.getElementById('estado').value = data.uf || '';
      document.getElementById('numero').focus();
    } catch {
      /* silently fail — user can fill manually */
    }
  });

  bindPainelCepLookup();
}

function bindPainelCepLookup() {
  const painelCep = document.getElementById('painelCep');
  painelCep?.addEventListener('blur', async () => {
    const cep = painelCep.value.replace(/\D/g, '');
    if (cep.length !== 8) return;

    try {
      const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await res.json();
      if (data.erro) return;

      document.getElementById('painelRua').value = data.logradouro || '';
      document.getElementById('painelBairro').value = data.bairro || '';
      document.getElementById('painelCidade').value = data.localidade || '';
      document.getElementById('painelEstado').value = data.uf || '';
      document.getElementById('painelNumero').focus();
    } catch {
      /* o cliente preenche o endereço manualmente */
    }
  });
}

/* Plan selection from cards */
function initPlanSelection() {
  document.querySelectorAll('[data-plano]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const plano = btn.dataset.plano;
      const select = document.getElementById('plano');
      if (select) {
        select.value = plano;
      }
    });
  });
}

/* Form Validation & Submit */
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const DEFAULT_API_BASE = 'http://localhost:3000';

function getApiBase() {
  if (typeof window !== 'undefined' && window.SAUDEMAIS_API_BASE) {
    return String(window.SAUDEMAIS_API_BASE).replace(/\/$/, '');
  }

  const meta = document.querySelector('meta[name="api-base"]');
  const content = meta?.getAttribute('content')?.trim();
  return (content || DEFAULT_API_BASE).replace(/\/$/, '');
}

function leadErrorMessage(data, status) {
  const code = data?.error?.code;
  const messages = {
    INVALID_CPF: 'CPF inválido.',
    INVALID_PASSWORD: 'A senha deve ter no mínimo 8 caracteres.',
    LGPD_REQUIRED: 'Você precisa aceitar a Política de Privacidade.',
    INVALID_MIME: 'Tipo de arquivo não permitido. Use PDF, JPG ou PNG.',
    FILE_TOO_LARGE: 'Arquivo muito grande. Máximo: 5 MB.',
    RATE_LIMITED: 'Muitas tentativas. Aguarde um minuto e tente de novo.',
  };
  if (code && messages[code]) return messages[code];
  if (status === 400) return 'Dados inválidos. Revise o formulário de cadastro.';
  if (status >= 500) return 'Não foi possível salvar o cadastro agora. Tente novamente em instantes.';
  return data?.error?.message || data?.message || 'Não foi possível enviar o cadastro. Tente novamente.';
}

function leadSuccessMessage(data) {
  const reference = data?.id ? ` Referência: ${data.id}.` : '';
  let access = '';
  if (data?.account === 'created') {
    access = ' Seu acesso foi criado com este e-mail e senha.';
  } else if (data?.account === 'existing') {
    access = ' Este e-mail já possui acesso; a senha anterior continua valendo.';
  } else if (data?.account === 'failed') {
    access = ' Não foi possível criar o acesso agora. Se você já tem senha, use Entrar.';
  }
  return `Nossa equipe entrará em contato em breve.${reference}${access}`;
}

function showFormError(errorEl, message) {
  if (!errorEl) return;
  errorEl.textContent = message;
  errorEl.hidden = false;
  errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function initFormValidation() {
  const form = document.getElementById('formCadastro');
  if (!form) return;

  const successMsg = document.getElementById('formSuccess');
  const errorMsg = document.getElementById('formError');

  form.querySelectorAll('input[type="file"]').forEach(fileInput => {
    fileInput.addEventListener('change', () => validateFileField(fileInput));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateForm(form)) return;

    const submitBtn = form.querySelector('.btn-submit');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');

    if (errorMsg) {
      errorMsg.hidden = true;
      errorMsg.textContent = '';
    }
    successMsg.hidden = true;

    submitBtn.disabled = true;
    btnText.hidden = true;
    btnLoading.hidden = false;

    try {
      const formData = new FormData(form);
      formData.set('nascimento', birthDateToIso(String(formData.get('nascimento') || '')));
      formData.set('cpf', String(formData.get('cpf') || '').replace(/\D/g, ''));
      formData.set('telefone', String(formData.get('telefone') || '').replace(/\D/g, ''));
      formData.set('cep', String(formData.get('cep') || '').replace(/\D/g, ''));
      formData.set('lgpd', document.getElementById('lgpd').checked ? 'true' : 'false');
      formData.delete('confirmarSenha');

      const response = await fetch(`${getApiBase()}/api/v1/leads`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(leadErrorMessage(data, response.status));
      }

      if (data.token) {
        localStorage.setItem('saudemais_token', data.token);
        const profile = await fetchClientProfile().catch(() => null);
        if (profile) persistClientDisplayName(profile);
        enterClientArea();
        return;
      }

      form.querySelectorAll('.form-group:not(.form-check)').forEach(group => {
        const input = group.querySelector('input, select, textarea');
        if (input && input.type !== 'file') input.value = '';
      });
      form.querySelectorAll('input[type="file"]').forEach(input => {
        input.value = '';
      });

      form.querySelector('#lgpd').checked = false;
      const successCopy = successMsg.querySelector('p');
      if (successCopy) {
        successCopy.textContent = leadSuccessMessage(data);
      }
      successMsg.hidden = false;
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (error) {
      const raw = error?.message || '';
      const offline = raw === 'Failed to fetch' || raw === 'NetworkError when attempting to fetch resource.';
      showFormError(
        errorMsg,
        offline
          ? 'Servidor indisponível. Verifique se a API está no ar.'
          : (raw || 'Não foi possível enviar o cadastro. Tente novamente.'),
      );
    } finally {
      submitBtn.disabled = false;
      btnText.hidden = false;
      btnLoading.hidden = true;
    }
  });

  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validateField(field);
      if (field.id === 'senha') {
        const confirm = document.getElementById('confirmarSenha');
        if (confirm?.value) validateField(confirm);
      }
    });
  });
}

function initLoginForm() {
  const form = document.getElementById('formEntrar');
  if (!form) return;

  const errorMsg = document.getElementById('loginError');
  const pendingNotice = sessionStorage.getItem('saudemais_login_notice');
  if (pendingNotice && errorMsg) {
    sessionStorage.removeItem('saudemais_login_notice');
    errorMsg.className = 'form-submit-error';
    errorMsg.hidden = false;
    errorMsg.textContent = pendingNotice;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateForm(form)) return;

    const submitBtn = form.querySelector('.btn-submit');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');

    if (errorMsg) {
      errorMsg.hidden = true;
      errorMsg.textContent = '';
    }

    submitBtn.disabled = true;
    btnText.hidden = true;
    btnLoading.hidden = false;

    const resetSubmitState = () => {
      submitBtn.disabled = false;
      btnText.hidden = false;
      btnLoading.hidden = true;
    };

    try {
      const response = await fetch(`${getApiBase()}/api/v1/auth/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: document.getElementById('loginEmail').value.trim(),
          password: document.getElementById('loginSenha').value,
          app_id: 'saudemais',
        }),
      });

      let body = null;
      try {
        body = await response.json();
      } catch {
        body = null;
      }

      if (response.ok && body?.token) {
        localStorage.setItem('saudemais_token', body.token);
        const profile = await fetchClientProfile().catch(() => null);
        if (profile) persistClientDisplayName(profile);
        enterClientArea();
        return;
      }

      if (errorMsg) {
        errorMsg.className = 'form-submit-error';
        errorMsg.hidden = false;
        errorMsg.textContent = body?.error?.message || 'E-mail ou senha incorretos. Tente novamente.';
      }
      resetSubmitState();
    } catch {
      if (errorMsg) {
        errorMsg.className = 'form-submit-error';
        errorMsg.hidden = false;
        errorMsg.textContent = 'Servidor indisponível. Tente novamente em instantes.';
      }
      resetSubmitState();
    }
  });

  form.querySelectorAll('input').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validateField(field);
    });
  });
}

function validateForm(form) {
  let valid = true;
  const fields = form.querySelectorAll('[required]');

  fields.forEach(field => {
    if (!validateField(field)) valid = false;
  });

  form.querySelectorAll('input[type="file"]').forEach(field => {
    if (field.files.length > 0 && !validateField(field)) valid = false;
  });

  return valid;
}

function validateField(field) {
  const group = field.closest('.form-group');
  const errorEl = group?.querySelector('.form-error');
  let message = '';

  if (field.type === 'checkbox') {
    if (!field.checked) message = 'Você precisa aceitar os termos.';
  } else if (!field.value.trim()) {
    message = 'Este campo é obrigatório.';
  } else if (field.id === 'nascimento' && !isValidBirthDate(field.value)) {
    message = 'Data inválida. Use dia/mês/ano, como 27/11/1990.';
  } else if (field.id === 'cpf' && !isValidCPF(field.value)) {
    message = 'CPF inválido.';
  } else if (field.id === 'email' && !isValidEmail(field.value)) {
    message = 'E-mail inválido.';
  } else if (field.id === 'telefone' && field.value.replace(/\D/g, '').length < 10) {
    message = 'Telefone inválido.';
  } else if (field.id === 'cep' && field.value.replace(/\D/g, '').length !== 8) {
    message = 'CEP inválido.';
  } else if (field.id === 'painelTelefone' && field.value.replace(/\D/g, '').length < 10) {
    message = 'Telefone inválido.';
  } else if (field.id === 'painelCep' && field.value.replace(/\D/g, '').length !== 8) {
    message = 'CEP inválido.';
  } else if (field.id === 'senha' && field.value.length < 8) {
    message = 'A senha deve ter no mínimo 8 caracteres.';
  } else if (field.id === 'confirmarSenha') {
    const senha = document.getElementById('senha')?.value ?? '';
    if (field.value.length < 8) {
      message = 'A senha deve ter no mínimo 8 caracteres.';
    } else if (field.value !== senha) {
      message = 'As senhas não coincidem.';
    }
  } else if (field.id === 'loginSenha' && field.value.length < 8) {
    message = 'A senha deve ter no mínimo 8 caracteres.';
  } else if (field.type === 'file' && field.files.length > 0) {
    message = validateFileSize(field.files[0]);
  }

  if (message) {
    field.classList.add('error');
    group?.classList.add('error');
    if (errorEl) errorEl.textContent = message;
    return false;
  }

  field.classList.remove('error');
  group?.classList.remove('error');
  if (errorEl) errorEl.textContent = '';
  return true;
}

function validateFileSize(file) {
  if (file.size > MAX_FILE_SIZE) {
    return 'Arquivo muito grande. Máximo: 5 MB.';
  }
  return '';
}

function validateFileField(field) {
  const group = field.closest('.form-group');
  const errorEl = group?.querySelector('.form-error');
  let message = '';

  if (field.files.length > 0) {
    message = validateFileSize(field.files[0]);
  }

  if (message) {
    field.classList.add('error');
    group?.classList.add('error');
    if (errorEl) errorEl.textContent = message;
    return false;
  }

  field.classList.remove('error');
  group?.classList.remove('error');
  if (errorEl) errorEl.textContent = '';
  return true;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidCPF(cpf) {
  const digits = cpf.replace(/\D/g, '');
  if (digits.length !== 11 || /^(\d)\1+$/.test(digits)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(digits[i]) * (10 - i);
  let rest = (sum * 10) % 11;
  if (rest === 10 || rest === 11) rest = 0;
  if (rest !== parseInt(digits[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(digits[i]) * (11 - i);
  rest = (sum * 10) % 11;
  if (rest === 10 || rest === 11) rest = 0;
  return rest === parseInt(digits[10]);
}

const PROPOSAL_STATUS = {
  pending: 'Proposta recebida',
  contacted: 'Equipe entrou em contato',
  qualified: 'Proposta em análise',
  converted: 'Plano confirmado',
  rejected: 'Proposta não seguida',
};

const DOCUMENT_LABELS = {
  identity: 'Documento de identidade',
  address_proof: 'Comprovante de residência',
};

function initClientArea() {
  const panel = document.getElementById('painelCliente');
  if (panel) {
    document.getElementById('formPainelDados')?.addEventListener('submit', saveClientData);
    document.getElementById('painelExportar')?.addEventListener('click', exportClientData);
    document.getElementById('painelExcluir')?.addEventListener('click', deleteClientAccount);
    document.getElementById('painelSair')?.addEventListener('click', signOutClient);
    openClientDashboard();
    return;
  }

  if (localStorage.getItem('saudemais_token')) void markClientNav();

  document.querySelector('.btn-nav-entrar')?.addEventListener('click', (event) => {
    if (!localStorage.getItem('saudemais_token')) return;
    event.preventDefault();
    enterClientArea();
  });
}

const CLIENT_NAME_KEY = 'saudemais_client_name';

function clientFirstName(fullName) {
  if (!fullName || !String(fullName).trim()) return '';
  return String(fullName).trim().split(/\s+/)[0];
}

function persistClientDisplayName(data) {
  const fullName = data?.proposal?.full_name || data?.account?.full_name || '';
  const firstName = clientFirstName(fullName);
  if (firstName) localStorage.setItem(CLIENT_NAME_KEY, firstName);
  return firstName;
}

function clearClientSession() {
  localStorage.removeItem('saudemais_token');
  localStorage.removeItem(CLIENT_NAME_KEY);
}

function setNavEnterLabel(label) {
  const navEnter = document.querySelector('.btn-nav-entrar');
  if (navEnter) navEnter.textContent = label || 'Entrar';
}

async function fetchClientProfile() {
  if (!localStorage.getItem('saudemais_token')) return null;
  const response = await fetch(`${getApiBase()}/api/v1/saudemais/me`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('saudemais_token')}` },
  });
  if (!response.ok) return null;
  return response.json().catch(() => null);
}

async function markClientNav() {
  const stored = localStorage.getItem(CLIENT_NAME_KEY);
  if (stored) {
    setNavEnterLabel(stored);
    return;
  }

  const data = await fetchClientProfile();
  const firstName = data ? persistClientDisplayName(data) : '';
  setNavEnterLabel(firstName || 'Minha área');
}

function enterClientArea() {
  window.location.href = 'area-cliente.html';
}

function authHeaders(json = false) {
  const headers = {
    Authorization: `Bearer ${localStorage.getItem('saudemais_token') || ''}`,
  };
  if (json) headers['Content-Type'] = 'application/json';
  return headers;
}

async function openClientDashboard() {
  const panel = document.getElementById('painelCliente');
  const content = document.getElementById('painelConteudo');
  const loading = document.getElementById('painelCarregando');
  if (!panel) return;

  if (content) content.hidden = true;
  if (loading) loading.hidden = false;

  if (!localStorage.getItem('saudemais_token')) {
    if (loading) loading.hidden = true;
    showPanelNotice('Entre pelo site para abrir esta área.', true);
    return;
  }

  try {
    const response = await fetch(`${getApiBase()}/api/v1/saudemais/me`, {
      headers: authHeaders(),
    });

    if (response.status === 401) {
      showLoginForm('Sua sessão expirou. Entre novamente.');
      return;
    }

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data?.error?.message || 'Não foi possível abrir sua área.');
    }

    persistClientDisplayName(data);
    renderClientDashboard(data);
    if (loading) loading.hidden = true;
    if (content) content.hidden = false;
  } catch (error) {
    if (loading) loading.hidden = true;
    if (content) content.hidden = false;
    showPanelNotice(error?.message || 'Não foi possível carregar sua área.', true);
  }
}

function renderClientDashboard(data) {
  const proposal = data?.proposal;
  const account = data?.account ?? {};

  const fullName = proposal?.full_name || account.full_name || '';
  const firstName = fullName.trim().split(/\s+/)[0];
  document.getElementById('painelSaudacao').textContent = firstName ? `Olá, ${firstName}` : 'Olá';
  document.getElementById('painelNome').textContent = fullName || '—';
  document.getElementById('painelEmail').textContent = account.email || '—';
  document.getElementById('painelNascimento').textContent = formatDateBr(proposal?.birth_date);

  const status = document.getElementById('painelStatus');
  status.textContent = proposal
    ? (PROPOSAL_STATUS[proposal.status] || 'Proposta em andamento')
    : 'Sem proposta';
  status.className = `painel-status is-${proposal?.status || 'empty'}`;

  const planCard = document.getElementById('painelPlanoCard');
  const planName = proposal?.plan_type || '';
  planCard.className = `painel-card painel-card-plano is-${planName.toLowerCase() || 'vazio'}`;
  document.getElementById('painelPlano').textContent = planName || '—';
  document.getElementById('painelReferencia').textContent = proposal?.id || '—';
  document.getElementById('painelDesde').textContent = proposal?.created_at
    ? `Enviada em ${formatDateBr(proposal.created_at)}`
    : 'Ainda sem envio';

  const empty = document.getElementById('painelSemProposta');
  const form = document.getElementById('formPainelDados');
  if (proposal) {
    empty.hidden = true;
    form.hidden = false;
    document.getElementById('painelTelefone').value = maskPhone(proposal.phone || '');
    document.getElementById('painelPlanoSelect').value = proposal.plan_type || 'Ouro';
    document.getElementById('painelCep').value = maskCEP(proposal.cep || '');
    document.getElementById('painelRua').value = proposal.street || '';
    document.getElementById('painelNumero').value = proposal.number || '';
    document.getElementById('painelComplemento').value = proposal.complement || '';
    document.getElementById('painelBairro').value = proposal.neighborhood || '';
    document.getElementById('painelCidade').value = proposal.city || '';
    document.getElementById('painelEstado').value = proposal.state || '';
    document.getElementById('painelObservacoes').value = proposal.notes || '';
  } else {
    empty.hidden = false;
    form.hidden = true;
  }

  const documents = document.getElementById('painelDocumentos');
  documents.replaceChildren();
  const files = proposal?.documents ?? [];
  if (files.length === 0) {
    const item = document.createElement('li');
    item.className = 'painel-doc painel-doc-vazio';
    item.textContent = 'Nenhum documento enviado.';
    documents.append(item);
    return;
  }

  files.forEach((file) => {
    const item = document.createElement('li');
    item.className = 'painel-doc';
    const label = document.createElement('span');
    label.className = 'painel-doc-tipo';
    label.textContent = DOCUMENT_LABELS[file.doc_type] || 'Documento';
    const link = document.createElement('a');
    link.href = file.file_url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = file.file_name || 'Abrir arquivo';
    item.append(label, link);
    documents.append(item);
  });
}

async function saveClientData(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateForm(form)) return;

  const submitBtn = form.querySelector('.btn-submit');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');
  submitBtn.disabled = true;
  btnText.hidden = true;
  btnLoading.hidden = false;
  showPanelNotice('');

  try {
    const response = await fetch(`${getApiBase()}/api/v1/saudemais/me`, {
      method: 'PATCH',
      headers: authHeaders(true),
      body: JSON.stringify({
        phone: document.getElementById('painelTelefone').value.replace(/\D/g, ''),
        plan_type: document.getElementById('painelPlanoSelect').value,
        cep: document.getElementById('painelCep').value.replace(/\D/g, ''),
        street: document.getElementById('painelRua').value.trim(),
        number: document.getElementById('painelNumero').value.trim(),
        complement: document.getElementById('painelComplemento').value.trim(),
        neighborhood: document.getElementById('painelBairro').value.trim(),
        city: document.getElementById('painelCidade').value.trim(),
        state: document.getElementById('painelEstado').value,
        notes: document.getElementById('painelObservacoes').value.trim(),
      }),
    });
    const data = await response.json().catch(() => ({}));
    if (response.status === 401) {
      showLoginForm('Sua sessão expirou. Entre novamente.');
      return;
    }
    if (!response.ok) {
      throw new Error('Não foi possível salvar os dados. Revise os campos e tente de novo.');
    }
    renderClientDashboard(data);
    showPanelNotice('Dados atualizados.');
  } catch (error) {
    showPanelNotice(error?.message || 'Não foi possível salvar os dados.', true);
  } finally {
    submitBtn.disabled = false;
    btnText.hidden = false;
    btnLoading.hidden = true;
  }
}

async function exportClientData() {
  showPanelNotice('');
  try {
    const response = await fetch(`${getApiBase()}/api/v1/lgpd/data-export`, {
      headers: authHeaders(),
    });
    if (response.status === 401) {
      showLoginForm('Sua sessão expirou. Entre novamente.');
      return;
    }
    if (!response.ok) {
      throw new Error('Não foi possível baixar seus dados agora.');
    }
    const data = await response.json();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'meus-dados-saudemais.json';
    link.click();
    URL.revokeObjectURL(url);
    showPanelNotice('Arquivo dos seus dados gerado.');
  } catch (error) {
    showPanelNotice(error?.message || 'Não foi possível baixar seus dados.', true);
  }
}

async function deleteClientAccount() {
  const confirmed = window.confirm('Excluir sua conta e anonimizar a proposta? Essa ação não pode ser desfeita.');
  if (!confirmed) return;

  showPanelNotice('');
  try {
    const response = await fetch(`${getApiBase()}/api/v1/lgpd/data-deletion`, {
      method: 'POST',
      headers: authHeaders(true),
      body: JSON.stringify({ confirm: true }),
    });
    if (response.status === 401) {
      showLoginForm('Sua sessão expirou. Entre novamente.');
      return;
    }
    if (!response.ok) {
      throw new Error('Não foi possível excluir a conta agora.');
    }
    clearClientSession();
    returnToSite('Sua conta foi excluída e os dados da proposta foram anonimizados.');
  } catch (error) {
    showPanelNotice(error?.message || 'Não foi possível excluir a conta.', true);
  }
}

async function signOutClient() {
  const token = localStorage.getItem('saudemais_token');
  clearClientSession();
  if (token) {
    await fetch(`${getApiBase()}/api/v1/auth/signout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    }).catch(() => undefined);
  }
  returnToSite();
}

function returnToSite() {
  window.location.href = 'index.html#entrar';
}

function showLoginForm(message) {
  const form = document.getElementById('formEntrar');
  const panel = document.getElementById('painelCliente');
  if (!form && panel) {
    clearClientSession();
    if (message) sessionStorage.setItem('saudemais_login_notice', message);
    window.location.href = 'index.html#entrar';
    return;
  }
  if (form) {
    form.hidden = false;
    document.querySelector('.btn-nav-entrar')?.setAttribute('aria-expanded', 'true');
  }

  setNavEnterLabel('Entrar');

  const title = document.getElementById('entrarTitulo');
  const subtitle = document.getElementById('entrarSubtitulo');
  if (title) title.innerHTML = 'Já tem cadastro? <em>Entre</em>';
  if (subtitle) subtitle.textContent = 'Acesse sua conta para acompanhar sua proposta e dados de plano.';

  const errorMsg = document.getElementById('loginError');
  if (errorMsg && message) {
    errorMsg.className = 'form-submit-error';
    errorMsg.hidden = false;
    errorMsg.textContent = message;
  }
}

function showPanelNotice(message, isError = false) {
  const notice = document.getElementById('painelAviso');
  if (!notice) return;
  notice.hidden = !message;
  notice.textContent = message;
  notice.classList.toggle('is-error', Boolean(message) && isError);
}

function formatDateBr(value) {
  if (!value) return '—';
  const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return String(value);
  return `${match[3]}/${match[2]}/${match[1]}`;
}
