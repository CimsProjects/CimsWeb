// Primera reunió gratuïta: valida el formulari i l'envia.
// PENDENT: triar per on arriben les sol·licituds (vegeu `envia`). Fins aleshores el formulari no envia res.

const form = document.getElementById('reunio');
const fet = document.getElementById('reunio-fet');
const msg = document.getElementById('msg-reunio');
const errorServeis = document.getElementById('serveis-error');
const boto = form.querySelector('button[type="submit"]');

const missatge = (text, tipus = '') => { msg.textContent = text; msg.className = `missatge ${tipus}`; };

/** Recull les dades del formulari en un objecte net. */
export function recull(f) {
  const d = new FormData(f);
  const net = (k) => String(d.get(k) ?? '').trim();
  return {
    serveis: d.getAll('serveis'),
    nom: net('nom'),
    empresa: net('empresa') || null,
    correu: net('correu'),
    telefon: net('telefon') || null,
    format: net('format'),
    missatge: net('missatge') || null,
  };
}

async function envia(_dades) {
  throw new Error('pendent');
}

function marca(camp, malament) {
  camp.setAttribute('aria-invalid', malament ? 'true' : 'false');
  return malament;
}

function valida() {
  const capServei = !form.querySelector('input[name="serveis"]:checked');
  errorServeis.hidden = !capServei;
  const nom = marca(form.nom, !form.nom.value.trim());
  const correu = marca(form.correu, !form.correu.value.trim() || !form.correu.checkValidity());
  const consentiment = !form.consentiment.checked;
  if (capServei) { form.querySelector('input[name="serveis"]').focus(); return 'Marqueu almenys una cosa que us interessi.'; }
  if (nom) { form.nom.focus(); return 'Falta el vostre nom.'; }
  if (correu) { form.correu.focus(); return 'Reviseu el correu electrònic.'; }
  if (consentiment) { form.consentiment.focus(); return 'Cal que accepteu com fem servir les dades.'; }
  return null;
}

form.addEventListener('change', (e) => {
  if (e.target.name === 'serveis' && form.querySelector('input[name="serveis"]:checked')) errorServeis.hidden = true;
});
form.addEventListener('input', (e) => {
  if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) e.target.setAttribute('aria-invalid', 'false');
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const error = valida();
  if (error) { missatge(error, 'error'); return; }
  boto.disabled = true;
  missatge('Enviant…');
  try {
    await envia(recull(form));
    form.hidden = true;
    fet.hidden = false;
    fet.focus();
  } catch (err) {
    missatge(err.message === 'pendent'
      ? 'Aquest formulari encara no està connectat. Aviat el podreu fer servir.'
      : 'No s\'ha pogut enviar. Torneu-ho a provar d\'aquí a una estona.', 'error');
  } finally {
    boto.disabled = false;
  }
});
