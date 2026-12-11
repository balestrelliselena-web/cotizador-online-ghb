const home = document.querySelector('#inicio');
const quoteScreen = document.querySelector('#cotizar-auto');
const tileGrid = document.querySelector('.tile-grid');
const insuranceIcons = [...document.querySelectorAll('button.insurance')];
const whatsapp = 'https://wa.me/5491135224715';

function renderRoute() {
  const showQuote = location.hash === '#cotizar-auto';
  home.hidden = showQuote;
  quoteScreen.hidden = !showQuote;
  if (showQuote) {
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

const quoteForm = document.querySelector('#quote');
const quoteError = document.querySelector('#quote-error');

quoteForm.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(quoteForm);
  const coverages = fields.getAll('coverage');
  const dni = fields.get('dni').trim();
  const plate = fields.get('plate').trim();
  quoteError.hidden = true;

  if (!coverages.length || !dni || !plate) {
    quoteError.textContent = 'Elegí al menos una cobertura y completá el DNI y la patente.';
    quoteError.hidden = false;
    return;
  }

  const message = [
    'Hola, me comunico desde el cotizador online.',
    'Quisiera solicitar la siguiente cotización de auto: ' + coverages.join(', ') + '.',
    'Mi DNI es ' + dni + ' y la patente es ' + plate + '.',
    'Muchas gracias.'
  ].join('\n');
  const url = new URL(whatsapp);
  url.searchParams.set('text', message);
  window.location.assign(url.href);
});
