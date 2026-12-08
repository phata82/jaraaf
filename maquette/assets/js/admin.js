/* JARAAF — back-office (maquette) : interactions légères, sans dépendance, aucune donnée envoyée. */
(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Notification
  const toast = $('.toast');
  let minuterie;
  const notifier = (texte) => {
    if (!toast) return;
    toast.textContent = texte;
    toast.classList.add('est-visible');
    clearTimeout(minuterie);
    minuterie = setTimeout(() => toast.classList.remove('est-visible'), 3800);
  };

  // Menu latéral (mobile et tablette)
  const lateral = $('#a-lateral');
  const burger = $('.a-burger');
  const voile = $('[data-voile]');
  const menu = (ouvrir) => {
    if (!lateral) return;
    lateral.classList.toggle('est-ouvert', ouvrir);
    if (burger) { burger.setAttribute('aria-expanded', String(ouvrir)); burger.setAttribute('aria-label', ouvrir ? 'Fermer le menu' : 'Ouvrir le menu'); }
    if (voile) voile.hidden = !ouvrir;
  };
  burger?.addEventListener('click', () => menu(!lateral.classList.contains('est-ouvert')));
  voile?.addEventListener('click', () => menu(false));

  // Recherche globale (Ctrl K)
  const dlg = $('#a-recherche');
  if (dlg) {
    const champ = $('input', dlg);
    const items = $$('.a-recherche__liste li', dlg);
    const vide = $('.a-recherche__vide', dlg);
    const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const filtrer = () => {
      const q = norm(champ.value.trim()); let n = 0;
      items.forEach((li) => { const ok = !q || norm(li.textContent).includes(q); li.hidden = !ok; n += ok; });
      vide.hidden = n > 0;
    };
    const ouvrir = () => { champ.value = ''; filtrer(); dlg.showModal(); champ.focus(); };
    $$('[data-ouvrir-recherche]').forEach((b) => b.addEventListener('click', ouvrir));
    champ.addEventListener('input', filtrer);
    champ.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const a = items.find((li) => !li.hidden)?.querySelector('a'); if (a) location.href = a.href; } });
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-fermer]')) dlg.close(); });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? dlg.close() : ouvrir(); }
    });
  }

  // Notifications
  const bNotifs = $('[data-notifs]');
  const pNotifs = $('[data-notifs-panneau]');
  bNotifs?.addEventListener('click', (e) => {
    e.stopPropagation();
    const ouvert = pNotifs.hidden;
    pNotifs.hidden = !ouvert; bNotifs.setAttribute('aria-expanded', String(ouvert));
  });
  document.addEventListener('click', (e) => { if (pNotifs && !pNotifs.hidden && !e.target.closest('[data-notifs-panneau]')) { pNotifs.hidden = true; bNotifs.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { menu(false); if (pNotifs) pNotifs.hidden = true; } });

  // Filtres à bouton unique (périodes, statuts)
  $$('.a-filtres').forEach((g) => g.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', g).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const cible = g.dataset.libelle && $(g.dataset.libelle);
    if (cible) cible.textContent = b.dataset.texte || b.textContent;
  }));

  // Onglets (role="tablist"), avec flèches du clavier
  $$('[role="tablist"]').forEach((liste) => {
    const onglets = $$('[role="tab"]', liste);
    const activer = (o, focus) => {
      onglets.forEach((x) => {
        const on = x === o;
        x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
        const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on;
      });
      if (focus) o.focus();
      if (liste.dataset.hash !== undefined) history.replaceState(null, '', '#' + o.id.replace(/^o-/, ''));
    };
    onglets.forEach((o, i) => {
      o.addEventListener('click', () => activer(o));
      o.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
        e.preventDefault(); activer(onglets[(i + d + onglets.length) % onglets.length], true);
      });
    });
    const depuisHash = location.hash && onglets.find((o) => o.id === 'o-' + location.hash.slice(1));
    if (depuisHash) activer(depuisHash);
  });

  // Lien qui ouvre un onglet de la page
  $$('[data-ouvrir-onglet]').forEach((b) => b.addEventListener('click', () => {
    const o = document.getElementById(b.dataset.ouvrirOnglet);
    if (o) { o.click(); o.focus(); }
  }));

  // Actions non connectées : message explicite
  $$('[data-demo]').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault();
    notifier(b.dataset.demo || 'Maquette : action disponible avec le back-office réel (Phase 4).');
  }));

  // Formulaires de démonstration : validation des champs requis, rien n'est enregistré
  $$('form[data-a-demo]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    let premier = null;
    $$('.a-champ', f).forEach((c) => {
      const el = $('input, select, textarea', c); const err = $('.a-erreur', c);
      if (!el) return;
      let t = '';
      if (el.required && !el.value.trim()) t = 'Champ obligatoire.';
      else if (el.type === 'email' && el.value && !el.checkValidity()) t = 'Adresse e-mail invalide.';
      el.setAttribute('aria-invalid', String(!!t)); if (err) err.textContent = t;
      if (t && !premier) premier = el;
    });
    if (premier) { premier.focus(); notifier('Merci de compléter les champs obligatoires.'); return; }
    notifier(f.dataset.aDemo || 'Maquette : vérification réussie, rien n\'a été enregistré.');
  }));

  // Connexion → double authentification → tableau de bord (aucune vérification réelle)
  const connexion = $('[data-connexion]');
  const deuxEtapes = $('[data-deux-etapes]');
  if (connexion && deuxEtapes) {
    connexion.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('input[type="email"]', connexion); const err = $('.a-erreur', connexion);
      if (!email.value || !email.checkValidity()) { err.textContent = 'Saisissez une adresse e-mail valide.'; email.setAttribute('aria-invalid', 'true'); email.focus(); return; }
      err.textContent = ''; email.removeAttribute('aria-invalid');
      connexion.hidden = true; deuxEtapes.hidden = false; $('input', deuxEtapes).focus();
    });
    const cases = $$('.a-code input', deuxEtapes);
    cases.forEach((c, i) => {
      c.addEventListener('input', () => { c.value = c.value.replace(/\D/g, '').slice(0, 1); if (c.value && cases[i + 1]) cases[i + 1].focus(); });
      c.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && !c.value && cases[i - 1]) cases[i - 1].focus(); });
      c.addEventListener('paste', (e) => {
        const t = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, cases.length);
        if (!t) return; e.preventDefault(); t.split('').forEach((d, j) => { cases[j].value = d; }); cases[Math.min(t.length, cases.length) - 1].focus();
      });
    });
    deuxEtapes.addEventListener('submit', (e) => {
      e.preventDefault();
      if (cases.some((c) => !c.value)) { $('.a-erreur', deuxEtapes).textContent = 'Saisissez les 6 chiffres.'; return; }
      location.href = 'index.html';
    });
    $('[data-retour-connexion]', deuxEtapes)?.addEventListener('click', () => { deuxEtapes.hidden = true; connexion.hidden = false; });
  }

  // Aperçu en direct du prix HT (fiche produit) : calculé seulement si un prix est saisi
  const ttc = $('[data-prix-ttc]'); const ht = $('[data-prix-ht]'); const tva = $('[data-tva]');
  if (ttc && ht && tva) {
    const maj = () => {
      const v = parseFloat(String(ttc.value).replace(',', '.')); const t = parseFloat(tva.value);
      ht.value = Number.isFinite(v) && Number.isFinite(t) ? (v / (1 + t / 100)).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €' : '';
    };
    ttc.addEventListener('input', maj); tva.addEventListener('change', maj); maj();
  }

  // Annotations de maquette
  const bascule = $('.bascule-notes');
  const setNotes = (on) => { doc.classList.toggle('annotations', on); bascule?.setAttribute('aria-pressed', String(on)); };
  bascule?.addEventListener('click', () => setNotes(!doc.classList.contains('annotations')));
  if (new URLSearchParams(location.search).has('notes')) setNotes(true);
})();
