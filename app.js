// ========== Cerope JS ==========

const form = document.getElementById('signupForm');
const exploreBtn = document.getElementById('exploreBtn');
const exploreMenu = document.getElementById('exploreMenu');

const fields = {
  name: {
    el: document.getElementById('name'),
    error: document.getElementById('nameError'),
    validate: v => v.trim().length >= 2 || 'Please enter your full name.'
  },
  email: {
    el: document.getElementById('email'),
    error: document.getElementById('emailError'),
    validate: v => /.+@.+\..+/.test(v) || 'Enter a valid email address.'
  },
  password: {
    el: document.getElementById('password'),
    error: document.getElementById('passwordError'),
    validate: v => v.length >= 8 || 'Password must be at least 8 characters.'
  },
  confirm: {
    el: document.getElementById('confirm'),
    error: document.getElementById('confirmError'),
    validate: v => v === document.getElementById('password').value || 'Passwords do not match.'
  },
  agree: {
    el: document.getElementById('agree'),
    error: document.getElementById('agreeError'),
    validate: () => document.getElementById('agree').checked || 'You must agree before continuing.'
  }
};

// Input validation on blur
Object.values(fields).forEach(({ el, error, validate }) => {
  if (!el) return;
  el.addEventListener('blur', () => {
    const res = validate(el.type === 'checkbox' ? el.checked : el.value);
    error.textContent = res === true ? '' : res;
  });
});

// Toggle password visibility
document.querySelectorAll('.toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-target');
    const input = document.getElementById(id);
    const isPwd = input.type === 'password';
    input.type = isPwd ? 'text' : 'password';
    btn.setAttribute('aria-label', isPwd ? 'Hide password' : 'Show password');
  });
});

// Handle form submit
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;
  for (const key in fields) {
    const { el, error, validate } = fields[key];
    const val = el.type === 'checkbox' ? el.checked : el.value;
    const res = validate(val);
    if (res !== true) {
      error.textContent = res;
      valid = false;
    } else {
      error.textContent = '';
    }
  }
  if (!valid) return;

  // Simulated submit
  const data = {
    name: fields.name.el.value.trim(),
    email: fields.email.el.value.trim()
  };
  localStorage.setItem('cerope-user', JSON.stringify(data));

  // Friendly success UI
  form.innerHTML = `
    <div class="success">
      <h2>Welcome to Cerope, ${data.name.split(' ')[0]} ✨</h2>
      <p>Your account has been created successfully. We sent a confirmation email to <strong>${data.email}</strong>.</p>
      <a href="#" class="btn btn-primary">Go to Dashboard</a>
    </div>
  `;
});

// Explore popover
let popoverOpen = false;
exploreBtn?.addEventListener('click', () => {
  popoverOpen = !popoverOpen;
  exploreBtn.setAttribute('aria-expanded', String(popoverOpen));
  if (popoverOpen) {
    exploreMenu.hidden = false;
    exploreMenu.setAttribute('open', '');
  } else {
    exploreMenu.hidden = true;
    exploreMenu.removeAttribute('open');
  }
});
document.addEventListener('click', (e) => {
  if (!popoverOpen) return;
  if (!exploreMenu.contains(e.target) && !exploreBtn.contains(e.target)) {
    popoverOpen = false;
    exploreBtn.setAttribute('aria-expanded', 'false');
    exploreMenu.hidden = true;
    exploreMenu.removeAttribute('open');
  }
});


