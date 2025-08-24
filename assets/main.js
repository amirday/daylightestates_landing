// Mobile nav toggle
(function(){
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if(!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('nav--open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  // Close nav on link click (mobile)
  nav.addEventListener('click', (e) => {
    const target = e.target;
    if(target && target.matches('a')) {
      nav.classList.remove('nav--open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

// Smooth scroll for same-page anchors
(function(){
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if(id.length > 1){
        const el = document.querySelector(id);
        if(el){
          e.preventDefault();
          el.scrollIntoView({behavior:'smooth', block:'start'});
          history.pushState(null, '', id);
        }
      }
    });
  });
})();

// Form validation and simulated submit

// Lead form integrations configuration
const FORM_CONFIG = {
  mode: 'simulate', // simulate | formspree | emailjs
  formspreeEndpoint: 'https://formspree.io/f/FORM_ID', // TODO: replace FORM_ID
  // EmailJS values: replace with your keys and template
  emailjs: {
    publicKey: 'PUBLIC_KEY',
    serviceId: 'SERVICE_ID',
    templateId: 'TEMPLATE_ID'
  }
};

(function(){
  const form = document.getElementById('offer-form');
  if(!form) return;

  const fields = {
    fullName: document.getElementById('fullName'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    address: document.getElementById('address'),
    propertyType: document.getElementById('propertyType'),
    timeline: document.getElementById('timeline'),
    message: document.getElementById('message')
  };
  const errors = {
    fullName: document.getElementById('error-fullName'),
    email: document.getElementById('error-email'),
    phone: document.getElementById('error-phone'),
    address: document.getElementById('error-address'),
    message: document.getElementById('error-message')
  };
  const status = document.getElementById('form-status');
  const btn = document.getElementById('submitBtn');

  const validators = {
    fullName: (v) => v.trim().length >= 2 || 'Please enter your full name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
    phone: (v) => /^[\d\s()+\-]{7,}$/.test(v.trim()) || 'Enter a valid phone number.'
  };

  function setError(input, msgEl, msg){
    input.setAttribute('aria-invalid', 'true');
    if(msgEl) msgEl.textContent = msg;
  }
  function clearError(input, msgEl){
    input.setAttribute('aria-invalid', 'false');
    if(msgEl) msgEl.textContent = '';
  }

  function validate(){
    let ok = true;
    // fullName
    const nameV = fields.fullName.value;
    const nameR = validators.fullName(nameV);
    if(nameR !== true){ ok = false; setError(fields.fullName, errors.fullName, nameR); } else { clearError(fields.fullName, errors.fullName); }
    // email
    const emailV = fields.email.value;
    const emailR = validators.email(emailV);
    if(emailR !== true){ ok = false; setError(fields.email, errors.email, emailR); } else { clearError(fields.email, errors.email); }
    // phone
    const phoneV = fields.phone.value;
    const phoneR = validators.phone(phoneV);
    if(phoneR !== true){ ok = false; setError(fields.phone, errors.phone, phoneR); } else { clearError(fields.phone, errors.phone); }
    return ok;
  }

  // Real-time light validation
  ['fullName','email','phone'].forEach(key=>{
    fields[key].addEventListener('input', () => {
      validate();
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    if(!validate()){
      status.textContent = 'Please fix the errors above.';
      return;
    }

    // Simulate a network request for UX (no backend)
    btn.disabled = true;
    btn.textContent = 'Submitting...';

    // Build payload (if integrating)
    const payload = {
      fullName: fields.fullName.value.trim(),
      email: fields.email.value.trim(),
      phone: fields.phone.value.trim(),
      address: fields.address.value.trim(),
      propertyType: fields.propertyType.value,
      timeline: fields.timeline.value,
      message: fields.message.value.trim(),
      source: 'daylightestates.com'
    };

    try {
      if(FORM_CONFIG.mode === 'formspree' && FORM_CONFIG.formspreeEndpoint.includes('/f/')){
        const resp = await fetch(FORM_CONFIG.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        if(!resp.ok) throw new Error('Formspree error');
      } else if(FORM_CONFIG.mode === 'emailjs' && window.emailjs){
        if(FORM_CONFIG.emailjs.publicKey && FORM_CONFIG.emailjs.serviceId && FORM_CONFIG.emailjs.templateId){
          // Initialize once
          if(!window.__emailjs_initialized){
            emailjs.init(FORM_CONFIG.emailjs.publicKey);
            window.__emailjs_initialized = true;
          }
          await emailjs.send(FORM_CONFIG.emailjs.serviceId, FORM_CONFIG.emailjs.templateId, payload);
        } else {
          throw new Error('EmailJS keys missing');
        }
      } else {
        // Default: simulate
        await new Promise(r => setTimeout(r, 900));
      }
    } catch(err){
      console.error(err);
      status.textContent = 'Sorry—something went wrong. Email us instead.';
      btn.disabled = false; btn.textContent = 'Request My Offer';
      return;
    }

    // UX: reset and announce success
    form.reset();
    Object.values(fields).forEach(input => input.setAttribute('aria-invalid', 'false'));
    status.textContent = 'Thanks—We’ll reach out shortly.';
    btn.disabled = false;
    btn.textContent = 'Request My Offer';

    // Scroll status into view on mobile for visibility
    status.scrollIntoView({behavior:'smooth', block:'nearest'});
  });
})();
