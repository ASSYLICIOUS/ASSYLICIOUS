(() => {
  const config = window.ASSYLICIOUS_CONFIG || {};
  const phone = String(config.whatsappNumber || '').replace(/\D/g, '');
  const quantity = document.getElementById('quantity');
  const flavour = document.getElementById('flavour');
  const custom = document.getElementById('custom-order');
  const toast = document.querySelector('.toast');
  let toastTimer;
  const notify = message => { toast.textContent = message; toast.classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('visible'), 4200); };


  document.querySelectorAll('.quantity-step').forEach(button => button.addEventListener('click', () => {
    const current = Math.max(0, Number.parseInt(quantity.value || '0', 10));
    quantity.value = String(Math.max(1, current + Number(button.dataset.step)));
  }));

  const sendWhatsApp = mode => {
    if (!phone) { notify('Ajoutez le numéro WhatsApp dans config.js.'); return; }
    if (!quantity.value || Number(quantity.value) < 1) { quantity.reportValidity(); quantity.focus(); return; }
    const pieces = Number(quantity.value);
    const requestedFlavour = flavour.value.trim();
    const personalized = custom.value.trim();
    let message = `Bonjour Assy, je souhaite ${mode === 'custom' ? 'faire une commande personnalisée' : 'commander des boules de neige'}.\nNombre de pièces : ${pieces}.`;
    if (requestedFlavour) message += `\nParfum souhaité : ${requestedFlavour}.`;
    if (personalized) message += `\nMa demande : ${personalized}`;
    if (mode === 'custom' && !personalized) { custom.focus(); custom.reportValidity(); return; }
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };
  document.getElementById('send-order').addEventListener('click', () => sendWhatsApp('standard'));
  document.getElementById('send-custom').addEventListener('click', () => sendWhatsApp('custom'));

  const dialog = document.querySelector('.image-dialog');
  const enlarged = dialog.querySelector('img');
  document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
    enlarged.src = button.dataset.zoom; enlarged.alt = button.dataset.alt || 'Visuel ASSYLICIOUS'; dialog.showModal();
  }));
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog.open) dialog.close(); });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
