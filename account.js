/* FASHION WEEK — CUENTA LOCAL DEMOSTRATIVA
   Los datos se guardan en este navegador. No sustituye autenticación de servidor. */
'use strict';
(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const USERS_KEY = 'fw_accounts_v1';
  const SESSION_KEY = 'fw_current_user_v1';
  let currentUser = null;

  function readUsers() {
    try { const value = JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); return Array.isArray(value) ? value : []; }
    catch { return []; }
  }
  function saveUsers(users) {
    try { localStorage.setItem(USERS_KEY, JSON.stringify(users)); return true; }
    catch { setMessage('No se pudo guardar la cuenta en este navegador. Revisa el espacio disponible.', true); return false; }
  }
  function notify(message) { if (typeof window.showToast === 'function') window.showToast(message); }
  function setMessage(message, error=false) {
    const box = $('#accountMessage');
    if (!box) return;
    box.textContent = message;
    box.classList.toggle('is-error', error);
    box.classList.toggle('is-success', !error && Boolean(message));
  }
  function setTab(tab) {
    const login = tab === 'login';
    $('#loginForm').hidden = !login;
    $('#registerForm').hidden = login;
    $$accountTabs().forEach(button => {
      const active = button.dataset.accountTab === tab;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
    });
    setMessage('');
  }
  function $$accountTabs() { return [...document.querySelectorAll('[data-account-tab]')].filter(el => el.classList.contains('account-tab')); }
  function openAccountModal() {
    setMessage('');
    if (currentUser) showProfile(); else showAuth('login');
    if (typeof window.openModal === 'function') window.openModal('profileModal');
    else { $('#profileModal').classList.add('show'); document.body.classList.add('locked'); }
  }
  function showAuth(tab='login') {
    $('#accountAuthView').hidden = false;
    $('#accountProfileView').hidden = true;
    setTab(tab);
  }
  function showProfile() {
    if (!currentUser) return showAuth('login');
    $('#accountAuthView').hidden = true;
    $('#accountProfileView').hidden = false;
    const data = currentUser.profile || {};
    $('#profileName').value = data.name || currentUser.name || '';
    $('#profileEmail').value = currentUser.email || '';
    $('#profilePhone').value = data.phone || currentUser.phone || '';
    $('#profileSize').value = data.size || currentUser.size || '';
    $('#profilePreference').value = data.preference || 'Ambas';
    $('#profileAddress').value = data.address || '';
    $('#accountUserName').textContent = data.name || currentUser.name || 'Cliente FASHION WEEK';
    $('#accountUserEmail').textContent = currentUser.email;
    $('#accountProfileAvatar').textContent = initials(data.name || currentUser.name || currentUser.email);
    updateHeader();
  }
  function initials(value) {
    const parts = String(value || 'FW').trim().split(/\s+/).filter(Boolean);
    return (parts.length > 1 ? parts[0][0] + parts[1][0] : parts[0].slice(0,2)).toUpperCase();
  }
  function updateHeader() {
    const button = $('#profileButton');
    if (!button) return;
    const icon = $('#profileIcon');
    const initial = $('#profileInitial');
    if (currentUser) {
      icon.hidden = true;
      initial.hidden = false;
      initial.textContent = initials(currentUser.profile?.name || currentUser.name || currentUser.email);
      button.title = 'Mi cuenta · ' + (currentUser.name || currentUser.email);
      button.setAttribute('aria-label', 'Mi cuenta de ' + (currentUser.name || currentUser.email));
    } else {
      icon.hidden = false;
      initial.hidden = true;
      button.title = 'Crear cuenta o iniciar sesión';
      button.setAttribute('aria-label', 'Crear cuenta o iniciar sesión');
    }
  }
  function bytesToHex(buffer) {
    return [...new Uint8Array(buffer)].map(byte => byte.toString(16).padStart(2,'0')).join('');
  }
  async function hashPassword(password, salt) {
    if (!window.crypto?.subtle || !window.TextEncoder) throw new Error('No está disponible el cifrado del navegador. Abre la tienda en Chrome o Edge actualizado.');
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const saltBytes = new Uint8Array(salt.match(/.{2}/g).map(part => parseInt(part, 16)));
    const bits = await crypto.subtle.deriveBits({name:'PBKDF2', salt:saltBytes, iterations:120000, hash:'SHA-256'}, key, 256);
    return bytesToHex(bits);
  }
  function makeSalt() {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return bytesToHex(bytes);
  }
  function setSession(user) {
    currentUser = user;
    try { sessionStorage.setItem(SESSION_KEY, user.email); } catch {}
    const profile = {...(user.profile || {}), name:user.profile?.name || user.name, email:user.email, phone:user.profile?.phone || user.phone || ''};
    if (typeof window.FW_SET_PROFILE === 'function') window.FW_SET_PROFILE(profile);
    else localStorage.setItem('fw_profile_v3', JSON.stringify(profile));
    showProfile();
  }
  async function register(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim().toLowerCase();
    const phone = String(form.get('phone') || '').trim();
    const size = String(form.get('size') || '');
    const password = String(form.get('password') || '');
    const confirm = String(form.get('passwordConfirm') || '');
    if (name.length < 3) return setMessage('Escribe tu nombre completo.', true);
    if (password.length < 8) return setMessage('La contraseña debe tener al menos 8 caracteres.', true);
    if (password !== confirm) return setMessage('Las contraseñas no coinciden.', true);
    if (!$('#registerAccept').checked) return setMessage('Debes aceptar el aviso de almacenamiento local.', true);
    const users = readUsers();
    if (users.some(user => user.email === email)) return setMessage('Ya existe una cuenta con ese correo. Inicia sesión.', true);
    try {
      const salt = makeSalt();
      const passwordHash = await hashPassword(password, salt);
      const user = {name,email,phone,size,salt,passwordHash,passwordAlgorithm:'PBKDF2-SHA256-120000',createdAt:new Date().toISOString(),profile:{name,email,phone,size,preference:'Ambas',address:''}};
      users.push(user);
      if (!saveUsers(users)) return;
      setSession(user);
      formElement.reset();
      setMessage('¡Tu cuenta demostrativa fue creada y guardada en este navegador!');
      notify('¡Bienvenido/a a FASHION WEEK! Tu cuenta quedó guardada en este navegador.');
    } catch (error) { setMessage(error.message || 'No se pudo crear la cuenta.', true); }
  }
  async function login(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const email = String(form.get('email') || '').trim().toLowerCase();
    const password = String(form.get('password') || '');
    const user = readUsers().find(item => item.email === email);
    if (!user) return setMessage('No encontramos una cuenta con ese correo. Puedes crear una.', true);
    try {
      const candidate = await hashPassword(password, user.salt);
      if (candidate !== user.passwordHash) return setMessage('La contraseña no es correcta.', true);
      setSession(user);
      formElement.reset();
      setMessage('Sesión iniciada correctamente.');
      notify('Sesión iniciada correctamente.');
    } catch (error) { setMessage(error.message || 'No se pudo iniciar sesión.', true); }
  }
  function logout() {
    currentUser = null;
    try { sessionStorage.removeItem(SESSION_KEY); } catch {}
    localStorage.removeItem('fw_profile_v3');
    if (typeof window.FW_SET_PROFILE === 'function') window.FW_SET_PROFILE({});
    updateHeader();
    showAuth('login');
    setMessage('Has cerrado sesión. Tu cuenta local permanece guardada en este navegador.');
    notify('Has cerrado sesión.');
  }
  function deleteAccount() {
    if (!currentUser) return;
    if (!window.confirm('¿Eliminar la cuenta y los datos de perfil guardados en este navegador? Esta acción no se puede deshacer.')) return;
    const email = currentUser.email;
    saveUsers(readUsers().filter(user => user.email !== email));
    logout();
    setMessage('La cuenta local fue eliminada de este navegador.');
  }
  function restoreSession() {
    let email = '';
    try { email = sessionStorage.getItem(SESSION_KEY) || ''; } catch {}
    if (!email) return updateHeader();
    currentUser = readUsers().find(user => user.email === email) || null;
    if (!currentUser) { try { sessionStorage.removeItem(SESSION_KEY); } catch {} return updateHeader(); }
    const profile = {...(currentUser.profile || {}), name:currentUser.profile?.name || currentUser.name, email:currentUser.email};
    if (typeof window.FW_SET_PROFILE === 'function') window.FW_SET_PROFILE(profile);
    updateHeader();
  }
  function syncProfile(event) {
    if (event.target?.id !== 'profileForm' || !currentUser) return;
    const data = Object.fromEntries(new FormData(event.target));
    const users = readUsers();
    const index = users.findIndex(user => user.email === currentUser.email);
    if (index < 0) return;
    users[index] = {...users[index],name:data.name,phone:data.phone,size:data.size,profile:{...data,email:currentUser.email}};
    if (saveUsers(users)) {
      currentUser = users[index];
      if (typeof window.FW_SET_PROFILE === 'function') window.FW_SET_PROFILE({...data,email:currentUser.email});
      $('#accountUserName').textContent = data.name;
      $('#accountProfileAvatar').textContent = initials(data.name);
      updateHeader();
    }
  }
  function syncCheckout(event) {
    if (event.target?.id !== 'checkoutForm' || !currentUser) return;
    const profile = JSON.parse(localStorage.getItem('fw_profile_v3') || '{}');
    const users = readUsers();
    const index = users.findIndex(user => user.email === currentUser.email);
    if (index < 0) return;
    users[index].profile = {...(users[index].profile || {}), ...profile, email:currentUser.email};
    currentUser = users[index];
    saveUsers(users);
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('#profileButton, #footerProfileButton');
    if (trigger) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      openAccountModal();
      return;
    }
    const tab = event.target.closest('[data-account-tab]');
    if (tab) { event.preventDefault(); setTab(tab.dataset.accountTab); return; }
    if (event.target.closest('#logoutButton')) { logout(); return; }
    if (event.target.closest('#deleteAccountButton')) { deleteAccount(); return; }
  }, true);
  document.addEventListener('submit', event => {
    if (event.target.id === 'loginForm') { login(event); return; }
    if (event.target.id === 'registerForm') { register(event); return; }
  }, true);
  // These listeners run after the existing store handlers to keep the app's profile object synchronized.
  document.addEventListener('submit', event => { syncProfile(event); syncCheckout(event); }, false);

  document.addEventListener('DOMContentLoaded', () => {
    restoreSession();
    $('#loginForm')?.addEventListener('submit', event => { /* handled by capture listener */ });
    $('#registerForm')?.addEventListener('submit', event => { /* handled by capture listener */ });
  });
})();
