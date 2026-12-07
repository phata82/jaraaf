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

  // Icône panier de l'en-tête
  document.querySelectorAll('[data-panier]').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault();
    notifier('Maquette : votre panier est vide. La boutique ouvrira en Phase 3.');
  }));

  // Fiche produit : galerie
  document.querySelectorAll('[data-galerie]').forEach((g) => {
    const img = g.querySelector('.galerie__principale img');
    const legende = g.querySelector('.galerie__principale figcaption');
    const boutons = [...g.querySelectorAll('.galerie__vignettes button')];
    boutons.forEach((b) => b.addEventListener('click', () => {
      boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      img.src = b.dataset.src;
      img.style.objectPosition = b.dataset.pos || '50% 50%';
      if (legende) legende.textContent = b.dataset.legende || '';
    }));
  });

  // Quantité
  document.querySelectorAll('[data-quantite]').forEach((q) => {
    const input = q.querySelector('input');
    const borne = (v) => Math.min(+input.max || 99, Math.max(+input.min || 1, v || 1));
    q.querySelector('[data-moins]').addEventListener('click', () => { input.value = borne(+input.value - 1); });
    q.querySelector('[data-plus]').addEventListener('click', () => { input.value = borne(+input.value + 1); });
    input.addEventListener('change', () => { input.value = borne(Math.round(+input.value)); });
  });

  // Favori
  document.querySelectorAll('[data-favori]').forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', on ? 'Retirer de mes favoris' : 'Ajouter à mes favoris');
    notifier(on ? 'Ajouté à vos favoris (maquette, non enregistré).' : 'Retiré de vos favoris.');
  }));

  // Journal : filtres par rubrique
  document.querySelectorAll('[data-filtres]').forEach((groupe) => {
    const section = groupe.closest('section');
    const cartes = [...section.querySelectorAll('[data-rubrique]')];
    const vide = section.querySelector('[data-vide]');
    groupe.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      groupe.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.filtre;
      let n = 0;
      cartes.forEach((c) => { const ok = f === 'tous' || c.dataset.rubrique === f; c.hidden = !ok; n += ok; });
      if (vide) vide.hidden = n > 0;
    });
  });

  // Mon compte : onglets (clavier : flèches gauche/droite/haut/bas)
  document.querySelectorAll('[data-onglets]').forEach((zone) => {
    const onglets = [...zone.querySelectorAll('[role="tab"]')];
    const activer = (o, focus) => {
      onglets.forEach((x) => {
        const on = x === o;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) o.focus();
    };
    onglets.forEach((o, i) => {
      o.addEventListener('click', () => activer(o));
      o.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        activer(onglets[(i + d + onglets.length) % onglets.length], true);
      });
    });
  });

  // Formulaires de démonstration : validation côté client, panneau de confirmation, aucun envoi
  document.querySelectorAll('[data-form-demo]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let premier = null;
      form.querySelectorAll('.groupe').forEach((g) => {
        const champ = g.querySelector('input, select, textarea');
        const err = g.querySelector('.erreur');
        let texte = '';
        if (champ.required && !champ.value.trim()) texte = 'Ce champ est obligatoire.';
        else if (champ.type === 'email' && !champ.checkValidity()) texte = 'Adresse e-mail invalide.';
        champ.setAttribute('aria-invalid', String(!!texte));
        if (err) err.textContent = texte;
        if (texte && !premier) premier = champ;
      });
      const msg = form.querySelector('.message-form');
      const accord = form.querySelector('input[name="consentement"]');
      if (premier) { if (msg) msg.textContent = 'Merci de compléter les champs indiqués.'; premier.focus(); return; }
      if (accord && !accord.checked) { if (msg) msg.textContent = 'Merci de cocher la case de consentement.'; accord.focus(); return; }
      const succes = form.parentElement.querySelector('[data-succes]');
      if (succes) { form.hidden = true; succes.hidden = false; succes.focus(); }
      else if (msg) msg.textContent = 'Maquette : aucune donnée n\'est envoyée.';
    });
  });

  // Annotations de maquette (contenus à confirmer)
  const bascule = document.querySelector('.bascule-notes');
  const setNotes = (on) => { doc.classList.toggle('annotations', on); bascule.setAttribute('aria-pressed', String(on)); };
  bascule.addEventListener('click', () => setNotes(!doc.classList.contains('annotations')));
  if (new URLSearchParams(location.search).has('notes')) setNotes(true);
})();
