/* JARAAF — maquette page d'accueil : interactions légères, sans dépendance. */
(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // En-tête : le bandeau d'annonce se replie et l'en-tête se densifie au défilement
  const haut = document.getElementById('haut');
  const annonce = haut.querySelector('.annonce');
  const majAnnonce = () => haut.style.setProperty('--h-annonce', annonce.offsetHeight + 'px');
  const majEntete = () => haut.classList.toggle('est-dense', window.scrollY > 40);
  majAnnonce(); majEntete();
  window.addEventListener('resize', majAnnonce);
  window.addEventListener('scroll', majEntete, { passive: true });

  // Menu mobile
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu-mobile');
  const basculerMenu = (ouvrir) => {
    burger.setAttribute('aria-expanded', String(ouvrir));
    burger.setAttribute('aria-label', ouvrir ? 'Fermer le menu' : 'Ouvrir le menu');
    menu.classList.toggle('est-ouvert', ouvrir);
    menu.setAttribute('aria-hidden', String(!ouvrir));
    document.body.style.overflow = ouvrir ? 'hidden' : '';
  };
  burger.addEventListener('click', () => basculerMenu(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) basculerMenu(false); });

  // Recherche du site (maquette : filtre sur des suggestions statiques)
  const recherche = document.getElementById('recherche');
  const champ = recherche.querySelector('input');
  const items = [...recherche.querySelectorAll('.recherche__resultats li')];
  const vide = recherche.querySelector('.recherche__vide');
  let declencheur = null;
  const ouvrirRecherche = (ouvrir) => {
    recherche.hidden = !ouvrir;
    document.body.style.overflow = ouvrir ? 'hidden' : '';
    if (ouvrir) { declencheur = document.activeElement; champ.value = ''; filtrer(); champ.focus(); }
    else if (declencheur) declencheur.focus();
  };
  const normaliser = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const filtrer = () => {
    const q = normaliser(champ.value.trim());
    let n = 0;
    items.forEach((li) => { const ok = !q || normaliser(li.textContent).includes(q); li.hidden = !ok; n += ok; });
    vide.hidden = n > 0;
  };
  document.querySelector('.ouvrir-recherche').addEventListener('click', () => ouvrirRecherche(true));
  recherche.querySelector('.fermer-recherche').addEventListener('click', () => ouvrirRecherche(false));
  recherche.addEventListener('click', (e) => { if (e.target === recherche || e.target.closest('a')) ouvrirRecherche(false); });
  champ.addEventListener('input', filtrer);

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!recherche.hidden) ouvrirRecherche(false);
    basculerMenu(false);
  });

  // Notification
  const toast = document.querySelector('.toast');
  let minuterie;
  const notifier = (texte) => {
    toast.textContent = texte;
    toast.classList.add('est-visible');
    clearTimeout(minuterie);
    minuterie = setTimeout(() => toast.classList.remove('est-visible'), 3800);
  };

  // Ajouter au panier : pas de vente tant que prix et stock ne sont pas validés
  document.querySelectorAll('[data-ajout-panier]').forEach((b) => b.addEventListener('click', () =>
    notifier('Maquette : le panier sera actif en Phase 3, une fois le prix et la contenance de GOWE confirmés.')));

  // Apparitions au défilement
  const elements = document.querySelectorAll('.revele, .arche');
  if (reduit || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('est-visible'));
  } else {
    const io = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('est-visible'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    elements.forEach((el) => io.observe(el));
  }

  // Bandeau cookies (maquette : le choix n'est mémorisé que pour la session)
  const cookies = document.getElementById('cookies');
  if (!sessionStorage.getItem('jaraaf-cookies')) {
    setTimeout(() => cookies.classList.add('est-visible'), 1400);
  }
  cookies.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    sessionStorage.setItem('jaraaf-cookies', b.className);
    cookies.classList.remove('est-visible');
  });

  // Lettre de la Maison : validation côté client, aucun envoi
  document.querySelectorAll('.form-lettre').forEach((form) => form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = form.querySelector('.message-form');
    const email = form.querySelector('input[type="email"]');
    const accord = form.querySelector('input[name="consentement"]');
    if (!email.value || !email.checkValidity()) { msg.textContent = 'Merci de saisir une adresse e-mail valide.'; email.focus(); return; }
    if (accord && !accord.checked) { msg.textContent = 'Merci de cocher la case de consentement.'; return; }
    msg.textContent = 'Maquette : aucune donnée n\'est envoyée. L\'inscription sera reliée au service d\'e-mailing en Phase 2.';
  }));

  // Annotations de maquette (contenus à confirmer)
  const bascule = document.querySelector('.bascule-notes');
  const setNotes = (on) => { doc.classList.toggle('annotations', on); bascule.setAttribute('aria-pressed', String(on)); };
  bascule.addEventListener('click', () => setNotes(!doc.classList.contains('annotations')));
  if (new URLSearchParams(location.search).has('notes')) setNotes(true);
})();
