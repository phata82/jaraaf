/* JARAAF — maquette page d'accueil : interactions légères, sans dépendance. */
(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // En-tête : se densifie après la bannière
  const entete = document.getElementById('entete');
  const majEntete = () => entete.classList.toggle('est-dense', window.scrollY > 40);
  majEntete();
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
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') basculerMenu(false); });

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

  // Parallaxe douce de l'interlude
  const parallaxe = document.querySelector('[data-parallaxe]');
  if (parallaxe && !reduit) {
    let ticking = false;
    const maj = () => {
      const r = parallaxe.parentElement.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      parallaxe.style.transform = `translate3d(0, ${(p * -8).toFixed(2)}%, 0)`;
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(maj); } }, { passive: true });
    maj();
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

  // Lettre de la maison : validation côté client, aucun envoi
  const form = document.getElementById('form-lettre');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = form.querySelector('.message-form');
    if (!form.courriel.checkValidity()) { msg.textContent = 'Merci de saisir une adresse e-mail valide.'; form.courriel.focus(); return; }
    if (!form.consentement.checked) { msg.textContent = 'Merci de cocher la case de consentement.'; return; }
    msg.textContent = 'Maquette : aucune donnée n\'est envoyée. L\'inscription sera reliée au service d\'e-mailing en Phase 2.';
  });

  // Annotations de maquette (contenus à confirmer)
  const bascule = document.querySelector('.bascule-notes');
  const setNotes = (on) => { doc.classList.toggle('annotations', on); bascule.setAttribute('aria-pressed', String(on)); };
  bascule.addEventListener('click', () => setNotes(!doc.classList.contains('annotations')));
  if (new URLSearchParams(location.search).has('notes')) setNotes(true);
})();
