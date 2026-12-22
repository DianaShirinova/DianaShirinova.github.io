(() => {
  const key = 'portfolio.fonts.v1';
  let choice = null;
  try { choice = localStorage.getItem(key); } catch {}
  const fonts = document.createElement('link');
  fonts.rel = 'stylesheet';
  fonts.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Lato:wght@300;400;700&display=swap';

  const banner = document.createElement('section');
  banner.id = 'privacy-banner';
  banner.setAttribute('aria-labelledby', 'privacy-title');
  banner.innerHTML = `
    <h2 id="privacy-title">Cookie and privacy preferences</h2>
    <p>This portfolio uses no advertising or analytics cookies. With your permission, we load Google Fonts, which shares your IP address with Google. We save your choice in this browser. <a href="privacy.html">Privacy policy</a></p>
    <div class="privacy-actions">
      <button data-manage>Manage preferences</button>
      <button data-choice="yes">Accept</button>
      <button data-choice="no">Decline</button>
    </div>`;

  const panel = document.createElement('dialog');
  panel.id = 'privacy-panel';
  panel.setAttribute('aria-labelledby', 'preferences-title');
  panel.innerHTML = `
    <h2 id="preferences-title">Cookie and privacy preferences</h2>
    <p><strong>Required storage</strong><br>This browser remembers your privacy choice and can store a cart ID when you shop.</p>
    <label><input type="checkbox"> Use Google Fonts</label>
    <p>Google receives your IP address and browser details when loading fonts. Leave this off to use system fonts.</p>
    <p>Marketing and analytics cookies are not used on this portfolio. The Shopify store has separate preferences. <a href="privacy.html">Privacy policy</a></p>
    <div class="privacy-actions">
      <button data-choice="yes">Accept all</button>
      <button data-choice="no">Decline all</button>
      <button data-save>Save my choices</button>
      <button data-close>Cancel</button>
    </div>`;
  document.body.append(banner, panel);
  const checkbox = panel.querySelector('input');
  function render() {
    banner.hidden = choice === 'yes' || choice === 'no' || !!document.querySelector('#privacy-policy');
    if (choice === 'yes') document.head.append(fonts);
    else fonts.remove();
  }
  function openPreferences() {
    checkbox.checked = choice === 'yes';
    panel.showModal();
  }
  function save(value) {
    choice = value;
    try { localStorage.setItem(key, choice); } catch {}
    panel.close();
    render();
  }
  document.getElementById('privacy-open').onclick = openPreferences;
  banner.querySelector('[data-manage]').onclick = openPreferences;
  panel.querySelector('[data-close]').onclick = () => panel.close();
  panel.querySelector('[data-save]').onclick = () => save(checkbox.checked ? 'yes' : 'no');
  for (const root of [banner, panel]) {
    root.querySelectorAll('[data-choice]').forEach(button => {
      button.onclick = () => save(button.dataset.choice);
    });
  }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      choice = event.newValue;
      render();
    }
  });
  render();
})();
