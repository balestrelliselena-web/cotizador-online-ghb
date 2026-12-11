const home = document.querySelector('#inicio');
const quoteScreens = [...document.querySelectorAll('.quote-screen')];
const tileGrid = document.querySelector('.tile-grid');
const insuranceIcons = [...document.querySelectorAll('button.insurance')];
const whatsapp = 'https://wa.me/5491135224715';

function renderRoute() {
  const activeScreen = quoteScreens.find(screen => '#' + screen.id === location.hash);
  home.hidden = Boolean(activeScreen);
  quoteScreens.forEach(screen => { screen.hidden = screen !== activeScreen; });
  if (activeScreen) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  } else if (location.hash === '#seguros') {
    document.querySelector('#seguros').scrollIntoView();
  }
}

insuranceIcons.forEach(icon => {
  icon.addEventListener('click', () => {
    tileGrid.dataset.expanded = icon.parentElement.dataset.product;
    insuranceIcons.forEach(other => {
      const expanded = other === icon;
      other.setAttribute('aria-expanded', String(expanded));
      document.getElementById(other.getAttribute('aria-controls')).hidden = !expanded;
    });
  });
});
window.addEventListener('hashchange', renderRoute);
renderRoute();


if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !home.hidden) {
  const lines = [...document.querySelectorAll('.hero-title span')];
  const text = lines.map(line => [...line.textContent]);
  lines.forEach(line => { line.textContent = '\u00a0'; });
  let delay = 150;
  text.forEach((letters, row) => {
    letters.forEach((_, index) => {
      window.setTimeout(() => { lines[row].textContent = letters.slice(0, index + 1).join(''); }, delay);
      delay += 85;
    });
  });
}

document.querySelectorAll('form[data-vehicle]').forEach(form => {
  const error = form.querySelector('[role=alert]');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const coverages = fields.getAll('coverage');
    const dni = fields.get('dni').trim();
    const plate = fields.get('plate').trim();
    const locality = fields.get('locality').trim();
    error.hidden = true;

    if (!coverages.length || !dni || !plate || !locality) {
      error.textContent = 'Elegí al menos una cobertura y completá el DNI, la patente y la localidad.';
      error.hidden = false;
      return;
    }

    const message = [
      'Hola, me comunico desde el cotizador online.',
      'Quisiera solicitar la siguiente cotización de ' + form.dataset.vehicle + ': ' + coverages.join(', ') + '.',
      'Mi DNI es ' + dni + ' y la patente es ' + plate + '.',
      'Localidad: ' + locality + '.',
      'Muchas gracias.'
    ].join('\n');
    const url = new URL(whatsapp);
    url.searchParams.set('text', message);
    window.location.assign(url.href);
  });
});
