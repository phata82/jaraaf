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

  // ===== Panier de démonstration (stocké dans le navigateur, aucun envoi) =====
  // Prix et contenances non confirmés : prix = null tant que la Maison ne les a pas validés.
  // Le jour venu, renseigner prix (en euros TTC) suffit : totaux et TVA se calculent seuls.
  const IMG = 'assets/img/';
  const CATALOGUE = {
    'gowe-1':      { nom: 'GOWE', detail: 'Format principal · contenance à confirmer', prix: null, img: IMG + 'JARAAF_photo_2_flacon_coffret.png', pos: '62% 50%' },
    'gowe-2':      { nom: 'GOWE', detail: 'Second format · contenance à confirmer', prix: null, img: IMG + 'JARAAF_photo_1_banniere_accueil.png', pos: '100% 50%' },
    'coffret':     { nom: 'Coffret', detail: 'Composition à confirmer', prix: null, img: IMG + 'JARAAF_photo_2_flacon_coffret.png', pos: '30% 50%' },
    'echantillon': { nom: 'Échantillon GOWE', detail: 'Format à confirmer', prix: null, img: IMG + 'JARAAF_photo_3_univers_olfactif.png', pos: '68% 50%' },
  };
  const CLE = 'jaraaf-panier';
  const lirePanier = () => {
    try { return (JSON.parse(localStorage.getItem(CLE)) || []).filter((l) => CATALOGUE[l.id] && l.qte > 0); }
    catch (e) { return []; }
  };
  const ecrirePanier = (p) => { localStorage.setItem(CLE, JSON.stringify(p)); majCompteur(); };
  const nbArticles = (p) => p.reduce((s, l) => s + l.qte, 0);
  const euros = (n) => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
  const prixOuAttente = (n) => (n == null ? '<span class="a-confirmer">À confirmer</span>' : euros(n));
  const sousTotal = (p) => (p.some((l) => CATALOGUE[l.id].prix == null) ? null : p.reduce((s, l) => s + CATALOGUE[l.id].prix * l.qte, 0));
  const echapper = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const majCompteur = () => {
    const n = nbArticles(lirePanier());
    document.querySelectorAll('[data-panier]').forEach((a) => {
      a.setAttribute('aria-label', `Panier, ${n} article${n > 1 ? 's' : ''}`);
      const c = a.querySelector('.panier__compte'); if (c) c.textContent = n;
    });
  };
  majCompteur();

  const ajouter = (id, qte) => {
    const p = lirePanier();
    const l = p.find((x) => x.id === id);
    if (l) l.qte = Math.min(10, l.qte + qte); else p.push({ id, qte });
    ecrirePanier(p);
    return p;
  };

  // Fenêtre « Ajouté à votre panier »
  const dialogue = document.getElementById('ajout');
  const ouvrirAjout = (id, qte, p) => {
    const prod = CATALOGUE[id];
    if (!dialogue || typeof dialogue.showModal !== 'function') { notifier(`${prod.nom} ajouté au panier.`); return; }
    const img = dialogue.querySelector('.ajout__article img');
    img.src = prod.img; img.style.objectPosition = prod.pos;
    dialogue.querySelector('.ajout__nom').textContent = prod.nom;
    dialogue.querySelector('.ajout__detail').textContent = `${prod.detail} · × ${qte}`;
    dialogue.querySelector('.ajout__prix').innerHTML = prixOuAttente(prod.prix == null ? null : prod.prix * qte);
    const n = nbArticles(p);
    dialogue.querySelector('[data-ajout-nb]').textContent = n;
    dialogue.querySelector('[data-ajout-pl]').textContent = n > 1 ? 's' : '';
    dialogue.querySelector('[data-ajout-total]').innerHTML = prixOuAttente(sousTotal(p));
    dialogue.showModal();
  };
  if (dialogue) {
    dialogue.addEventListener('click', (e) => { if (e.target === dialogue || e.target.closest('[data-fermer]')) dialogue.close(); });
  }

  document.querySelectorAll('[data-ajout-panier]').forEach((b) => b.addEventListener('click', () => {
    let id = b.dataset.ajoutPanier;
    if (b.hasAttribute('data-format')) { const r = document.querySelector('input[name="format"]:checked'); id = r ? r.value : 'gowe-1'; }
    if (!CATALOGUE[id]) id = 'gowe-1';
    const q = document.querySelector('[data-quantite] input');
    const qte = b.hasAttribute('data-format') && q ? Math.max(1, +q.value || 1) : 1;
    ouvrirAjout(id, qte, ajouter(id, qte));
  }));

  document.querySelectorAll('[data-prevenir]').forEach((b) => b.addEventListener('click', () =>
    notifier('Maquette : l\'alerte de retour en stock sera active avec la boutique en ligne.')));

  // Tri de la boutique
  document.querySelectorAll('[data-tri]').forEach((s) => s.addEventListener('change', () => {
    const liste = document.querySelector('[data-liste-produits]');
    const items = [...liste.children];
    items.sort((a, b) => (s.value === 'nom'
      ? a.dataset.nom.localeCompare(b.dataset.nom, 'fr')
      : +a.dataset.ordre - +b.dataset.ordre));
    items.forEach((li) => liste.appendChild(li));
  }));

  // Récapitulatif (panier et tunnel de commande)
  const rendreRecap = (p, livraison) => {
    const st = sousTotal(p);
    const tva = st == null ? null : st - st / 1.2;
    return `<h2>Récapitulatif</h2>
      <ul class="recap__articles">${p.map((l) => { const pr = CATALOGUE[l.id]; return `
        <li><img src="${pr.img}" alt="" style="object-position:${pr.pos}"><div><b>${echapper(pr.nom)}</b><small>${echapper(pr.detail)} · × ${l.qte}</small></div><span>${prixOuAttente(pr.prix == null ? null : pr.prix * l.qte)}</span></li>`; }).join('')}
      </ul>
      <dl class="recap__lignes">
        <div><dt>Sous-total</dt><dd>${prixOuAttente(st)}</dd></div>
        <div><dt>Livraison</dt><dd>${livraison || 'Calculée à l\'étape livraison'}</dd></div>
        <div class="recap__total"><dt>Total TTC</dt><dd>${prixOuAttente(st)}</dd></div>
      </dl>
      <p class="recap__tva">${tva == null ? 'TVA incluse : montant à confirmer' : 'Dont TVA 20 % : ' + euros(tva)}</p>`;
  };
  const majRecaps = (livraison) => {
    const p = lirePanier();
    document.querySelectorAll('[data-recap]').forEach((r) => { r.innerHTML = rendreRecap(p, livraison); });
    const vide = p.length === 0;
    document.querySelectorAll('[data-panier-vide]').forEach((e) => { e.hidden = !vide; });
    document.querySelectorAll('[data-panier-plein]').forEach((e) => { e.hidden = vide; });
  };

  // Page panier
  const lignes = document.querySelector('[data-lignes]');
  const rendrePanier = () => {
    if (!lignes) return;
    const p = lirePanier();
    lignes.innerHTML = p.map((l) => { const pr = CATALOGUE[l.id]; return `
      <tr data-id="${l.id}">
        <td><div class="ligne-article"><img src="${pr.img}" alt="" style="object-position:${pr.pos}"><div><b>${echapper(pr.nom)}</b><small class="a-confirmer">${echapper(pr.detail)}</small><button type="button" class="lien-souligne" data-retirer>Retirer</button></div></div></td>
        <td><div class="quantite"><button type="button" data-q="-1" aria-label="Diminuer la quantité de ${echapper(pr.nom)}">−</button><input type="number" min="1" max="10" value="${l.qte}" aria-label="Quantité de ${echapper(pr.nom)}" inputmode="numeric"><button type="button" data-q="1" aria-label="Augmenter la quantité de ${echapper(pr.nom)}">+</button></div></td>
        <td class="ligne-total">${prixOuAttente(pr.prix == null ? null : pr.prix * l.qte)}</td>
      </tr>`; }).join('');
    majRecaps();
  };
  if (lignes) {
    const changer = (id, f) => { const p = lirePanier().map((l) => (l.id === id ? { id, qte: f(l.qte) } : l)).filter((l) => l.qte > 0); ecrirePanier(p); rendrePanier(); };
    lignes.addEventListener('click', (e) => {
      const tr = e.target.closest('tr'); if (!tr) return;
      const b = e.target.closest('[data-q]');
      if (b) { changer(tr.dataset.id, (q) => Math.min(10, Math.max(1, q + +b.dataset.q))); lignes.querySelector(`tr[data-id="${tr.dataset.id}"] [data-q="${b.dataset.q}"]`)?.focus(); }
      if (e.target.closest('[data-retirer]')) { changer(tr.dataset.id, () => 0); notifier('Article retiré du panier.'); }
    });
    lignes.addEventListener('change', (e) => {
      const tr = e.target.closest('tr'); if (!tr || e.target.type !== 'number') return;
      changer(tr.dataset.id, () => Math.min(10, Math.max(1, Math.round(+e.target.value) || 1)));
    });
    rendrePanier();
  } else {
    majRecaps();
  }

  // Code avantage : aucun code n'existe encore
  document.querySelectorAll('[data-code]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const champ = f.querySelector('input'); const err = f.querySelector('.erreur');
    err.textContent = champ.value.trim()
      ? 'Ce code n\'est pas reconnu. Les codes avantage seront créés depuis le back-office.'
      : 'Saisissez un code.';
    champ.setAttribute('aria-invalid', 'true');
  }));

  // Tunnel de commande : informations → livraison → paiement → confirmation (aperçu)
  const tunnel = document.querySelector('[data-tunnel]');
  if (tunnel) {
    const etapes = [...tunnel.querySelectorAll('form[data-etape]')];
    const titre = tunnel.querySelector('[data-titre-etape]');
    const pas = [...tunnel.querySelectorAll('[data-pas]')];
    const ordre = ['infos', 'livraison', 'paiement'];
    const choix = (n) => tunnel.querySelector(`input[name="${n}"]:checked`);
    const montrer = (nom) => {
      etapes.forEach((f) => { f.hidden = f.dataset.etape !== nom; });
      const i = ordre.indexOf(nom);
      pas.forEach((li, j) => {
        li.classList.toggle('fait', j < i);
        if (j === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
      const f = etapes.find((x) => x.dataset.etape === nom);
      titre.innerHTML = f.dataset.titre;
      majRecaps(i >= 2 ? `${choix('mode').dataset.libelle} · tarif à confirmer` : null);
      window.scrollTo({ top: 0, behavior: reduit ? 'auto' : 'smooth' });
      titre.focus({ preventScroll: true });
    };
    const valider = (form) => {
      let premier = null;
      form.querySelectorAll('.groupe').forEach((g) => {
        const c = g.querySelector('input, select, textarea'); const err = g.querySelector('.erreur');
        let t = '';
        if (c.required && !c.value.trim()) t = 'Ce champ est obligatoire.';
        else if (c.type === 'email' && !c.checkValidity()) t = 'Adresse e-mail invalide.';
        c.setAttribute('aria-invalid', String(!!t)); if (err) err.textContent = t;
        if (t && !premier) premier = c;
      });
      if (premier) premier.focus();
      return !premier;
    };
    etapes.forEach((form) => form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nom = form.dataset.etape;
      if (nom === 'infos' && valider(form)) montrer('livraison');
      else if (nom === 'livraison') montrer('paiement');
      else if (nom === 'paiement') {
        const cgv = form.querySelector('[name="cgv"]'); const msg = form.querySelector('.message-form');
        if (!cgv.checked) { msg.textContent = 'Merci d\'accepter les conditions générales de vente.'; cgv.focus(); return; }
        const val = (n) => tunnel.querySelector(`[name="${n}"]`).value.trim();
        const p = lirePanier();
        const conf = tunnel.querySelector('[data-etape="confirmation"]');
        conf.querySelector('[data-conf-prenom]').textContent = val('prenom') ? ', ' + val('prenom') : '';
        conf.querySelector('[data-conf-mode]').textContent = choix('mode').dataset.libelle;
        conf.querySelector('[data-conf-adresse]').textContent = [val('adresse'), `${val('cp')} ${val('ville')}`.trim(), val('pays')].filter(Boolean).join(', ');
        conf.querySelector('[data-conf-paiement]').textContent = `${choix('paiement').dataset.libelle} (aperçu)`;
        const n = nbArticles(p);
        conf.querySelector('[data-conf-nb]').textContent = `${n} article${n > 1 ? 's' : ''}`;
        conf.querySelector('[data-conf-liste]').textContent = p.map((l) => `${CATALOGUE[l.id].nom} × ${l.qte}`).join(', ');
        tunnel.querySelector('[data-panier-plein]').hidden = true;
        tunnel.querySelector('.etapes-commande').hidden = true;
        titre.hidden = true;
        conf.hidden = false;
        window.scrollTo({ top: 0 });
        conf.focus({ preventScroll: true });
      }
    }));
    tunnel.querySelectorAll('[data-retour]').forEach((b) => b.addEventListener('click', () => montrer(b.dataset.retour)));
    if (lirePanier().length) montrer('infos');
  }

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
    // Mobile : balayer l'image principale pour changer de visuel
    const zone = g.querySelector('.galerie__principale');
    let depart = null;
    zone.addEventListener('touchstart', (e) => { depart = e.touches[0].clientX; }, { passive: true });
    zone.addEventListener('touchend', (e) => {
      if (depart === null) return;
      const dx = e.changedTouches[0].clientX - depart;
      depart = null;
      if (Math.abs(dx) < 40 || !boutons.length) return;
      const i = boutons.findIndex((x) => x.getAttribute('aria-pressed') === 'true');
      const n = (Math.max(i, 0) + (dx < 0 ? 1 : -1) + boutons.length) % boutons.length;
      boutons[n].click();
    });
  });

  // Pied de page : accordéons fermés sur mobile, ouverts au-delà
  const mqPied = window.matchMedia('(max-width: 719px)');
  const pieds = [...document.querySelectorAll('.pied__groupe details')];
  const majPied = () => pieds.forEach((d) => { d.open = !mqPied.matches; });
  majPied();
  mqPied.addEventListener('change', majPied);
  pieds.forEach((d) => d.querySelector('summary').addEventListener('click', (e) => { if (!mqPied.matches) e.preventDefault(); }));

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
    const section = groupe.closest('main') || document;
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

  // Conseiller JARAAF : démonstration avec réponses préenregistrées, sans IA.
  // Aucune caractéristique, aucun prix ni délai n'est inventé : ce qui n'est pas validé reste « à confirmer ».
  const conseiller = document.querySelector('[data-conseiller]');
  if (conseiller) {
    const bulle = conseiller.querySelector('[data-conseiller-ouvrir]');
    const panneau = conseiller.querySelector('.conseiller__panneau');
    const fil = conseiller.querySelector('[data-conseiller-fil]');
    const choix = conseiller.querySelector('[data-conseiller-choix]');
    const form = conseiller.querySelector('[data-conseiller-form]');
    const champ = form.querySelector('input');
    const AC = (t) => `<span class="a-confirmer">${t}</span>`;
    const ACCUEIL = ['parfum', 'cadeau', 'livraison', 'suivi', 'maison'];
    const SCENARIO = {
      parfum: { q: 'Trouver mon parfum', r: ['Avec plaisir. Quelles atmosphères vous attirent ?'], suite: ['bois', 'epices', 'frais'] },
      bois: { q: 'Boisé et fumé', r: null, suite: ['gowe', 'echantillon', 'accueil'] },
      epices: { q: 'Chaud et épicé', r: null, suite: ['gowe', 'echantillon', 'accueil'] },
      frais: { q: 'Frais et lumineux', r: null, suite: ['gowe', 'echantillon', 'accueil'] },
      gowe: { q: 'Découvrir GOWE', r: ['GOWE est la première création de la Maison : « une mémoire que l\'on porte ».', '<a href="gowe.html">Voir la fiche GOWE</a>'], suite: ['echantillon', 'accueil'] },
      echantillon: { q: 'Essayer avant d\'acheter', r: [`Un format d'essai est envisagé dans la boutique : contenance et prix ${AC('à confirmer')}.`, '<a href="boutique.html">Voir la boutique</a>'], suite: ['accueil'] },
      cadeau: { q: 'Offrir un parfum', r: [`Un coffret est prévu dans la boutique ; son contenu et son prix sont ${AC('à confirmer')}.`, '<a href="boutique.html">Voir la boutique</a>'], suite: ['accueil'] },
      livraison: { q: 'Livraison et retours', r: [`Les zones, délais et tarifs de livraison sont ${AC('à confirmer')} par la Maison. Les conditions de retour figureront dans les conditions générales de vente.`], suite: ['maison', 'accueil'] },
      suivi: { q: 'Suivre ma commande', r: ['Votre numéro de commande et votre adresse e-mail suffisent.', '<a href="suivi.html">Suivre une commande</a>'], suite: ['accueil'] },
      maison: { q: 'Parler à la Maison', r: ['Notre équipe vous répondra personnellement.', '<a href="contact.html">Écrire à la Maison</a>'], suite: ['accueil'] },
      accueil: { q: 'Autre question', r: ['Que puis-je faire pour vous ?'], suite: ACCUEIL },
    };
    const AMBIANCE = [`La composition olfactive de GOWE est ${AC('à confirmer')} : je ne peux pas encore vous dire si elle correspond à cette envie.`, 'Je préfère ne rien affirmer avant que la Maison ne l\'ait validée.'];

    const message = (lignes, qui) => {
      const m = document.createElement('div');
      m.className = `conseiller__msg conseiller__msg--${qui}`;
      if (qui === 'client') { const p = document.createElement('p'); p.textContent = lignes; m.append(p); }
      else m.innerHTML = lignes.map((l) => `<p>${l}</p>`).join('');
      fil.append(m);
      fil.scrollTop = fil.scrollHeight;
    };
    const proposer = (cles) => {
      choix.replaceChildren(...cles.map((c) => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = SCENARIO[c].q;
        b.addEventListener('click', () => repondre(c));
        return b;
      }));
    };
    const repondre = (cle) => {
      const s = SCENARIO[cle];
      message(s.q, 'client');
      choix.replaceChildren();
      setTimeout(() => { message(s.r || AMBIANCE, 'maison'); proposer(s.suite); }, 450);
    };
    let demarre = false;
    const ouvrir = (on) => {
      panneau.hidden = !on;
      bulle.setAttribute('aria-expanded', String(on));
      conseiller.classList.toggle('est-ouvert', on);
      if (on && !demarre) {
        demarre = true;
        message(['Bonjour, je suis le conseiller de la Maison JARAAF.', 'Je peux vous orienter vers nos créations, la boutique ou le suivi de commande.'], 'maison');
        proposer(ACCUEIL);
      }
      if (on) champ.focus({ preventScroll: true }); else bulle.focus({ preventScroll: true });
    };
    bulle.addEventListener('click', () => ouvrir(panneau.hidden));
    conseiller.querySelector('[data-conseiller-fermer]').addEventListener('click', () => ouvrir(false));
    conseiller.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panneau.hidden) ouvrir(false); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const texte = champ.value.trim();
      if (!texte) return;
      message(texte, 'client');
      champ.value = '';
      setTimeout(() => {
        message(['Dans la version finale, un conseiller IA répondra ici à partir des seules informations validées par la Maison.', 'Pour cette démonstration, choisissez l\'une des suggestions.'], 'maison');
        proposer(ACCUEIL);
      }, 450);
    });
  }

  // Annotations de maquette (contenus à confirmer)
  const bascule = document.querySelector('.bascule-notes');
  const setNotes = (on) => { doc.classList.toggle('annotations', on); bascule.setAttribute('aria-pressed', String(on)); };
  bascule.addEventListener('click', () => setNotes(!doc.classList.contains('annotations')));
  if (new URLSearchParams(location.search).has('notes')) setNotes(true);
})();
