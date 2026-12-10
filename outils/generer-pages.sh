#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# JARAAF — assemble les pages de la maquette.
#
# Chaque page est écrite une seule fois dans src/pages/<nom>.html (contenu du
# <main> uniquement, précédé de trois commentaires de métadonnées) ; ce script
# y ajoute l'en-tête, le menu, la recherche, le pied de page et les scripts
# communs, puis écrit maquette/<nom>.html.
#
#   Métadonnées attendues en tête de fichier :
#     <!-- titre: Titre de l'onglet -->
#     <!-- description: Méta-description SEO -->
#     <!-- retour: page.html -->   (facultatif : flèche de retour à la place du menu, sur mobile)
#     <!-- actif: maison|boutique|creations|journal|pro|contact|compte|accueil -->
#
# Usage : bash outils/generer-pages.sh     (depuis la racine du dépôt)
# ---------------------------------------------------------------------------
set -euo pipefail
racine="$(cd "$(dirname "$0")/.." && pwd)"
src="$racine/src/pages"
dest="$racine/maquette"

meta() { sed -n "s/^<!-- $1: \(.*\) -->$/\1/p" "$2" | head -n1; }
cur()  { [ "$actif" = "$1" ] && printf ' aria-current="page"' || true; }

for fichier in "$src"/*.html; do
  nom="$(basename "$fichier" .html)"
  titre="$(meta titre "$fichier")"
  description="$(meta description "$fichier")"
  actif="$(meta actif "$fichier")"
  retour="$(meta retour "$fichier")"

  {
cat <<EOF
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${titre}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#0E0C0A">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${titre}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="assets/img/JARAAF_photo_1_banniere_accueil.png">
  <link rel="alternate" hreflang="fr" href="${nom}.html">
  <link rel="icon" href="assets/img/embleme-or.png">
  <!-- Maquette : polices Google. En production, auto-hébergées (RGPD + performance). -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/maquette.css">
  <link rel="stylesheet" href="assets/css/pages.css">
  <link rel="stylesheet" href="assets/css/boutique.css">
</head>
<body data-page="${nom}"$( [ -n "$retour" ] && printf ' class="avec-retour"' || true )>
  <!-- Fichier généré par outils/generer-pages.sh à partir de src/pages/${nom}.html : modifier la source, pas ce fichier. -->
  <a class="skip" href="#contenu">Aller au contenu</a>

  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <defs>
      <pattern id="motif-tri" width="84" height="72" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor" stroke-width="1">
          <path d="M0 72 42 0 84 72Z"/><path d="M14 64 42 16 70 64Z"/><path d="M28 56 42 32 56 56Z"/><path d="M42 0 84 0 63 36Z" opacity=".6"/>
        </g>
      </pattern>
    </defs>
  </svg>

  <div class="haut" id="haut">
    <p class="annonce" data-note="Prototype : « Livraison offerte en France dès 150 € · Échantillon GOWE offert ». Offres à confirmer par JARAAF avant affichage.">GOWE · Première création de la Maison JARAAF</p>
    <header class="entete">
      <div class="entete__gauche">
        <button class="burger" aria-expanded="false" aria-controls="menu-mobile" aria-label="Ouvrir le menu"><span></span><span></span></button>
$( [ -n "$retour" ] && printf '        <a class="retour-mobile" href="%s" aria-label="Retour"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></a>
' "$retour" || true )
        <nav class="entete__nav" aria-label="Navigation principale">
          <a href="maison.html"$(cur maison)>La Maison</a>
          <a href="creations.html"$(cur creations)>Nos créations</a>
          <a href="boutique.html"$(cur boutique)>Boutique</a>
          <a href="journal.html"$(cur journal)>Journal</a>
        </nav>
      </div>
      <a class="entete__marque" href="index.html" aria-label="JARAAF — accueil"><img src="assets/img/embleme-or.png" alt="JARAAF" width="642" height="889"></a>
      <div class="entete__outils">
        <a class="masque-mobile" href="professionnels.html"$(cur pro)>Espace pro</a>
        <a class="masque-mobile" href="contact.html"$(cur contact)>Contact</a>
        <span class="langue masque-mobile" role="group" aria-label="Langue"><button aria-current="true" lang="fr">FR</button><span aria-hidden="true">/</span><button lang="en" data-note="Version anglaise : à venir">EN</button></span>
        <button class="ouvrir-recherche" type="button" aria-label="Rechercher sur le site" aria-controls="recherche">
          <svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>
        </button>
        <a class="masque-mobile" href="compte.html" aria-label="Mon compte"$(cur compte)>
          <svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>
        </a>
        <a class="panier" href="panier.html" data-panier aria-label="Panier, 0 article"$(cur panier)>
          <svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="panier__compte">0</span>
        </a>
      </div>
    </header>
  </div>

  <div class="menu-mobile" id="menu-mobile" aria-hidden="true">
    <ol>
      <li><a href="maison.html"$(cur maison)>La Maison</a></li>
      <li><a href="creations.html"$(cur creations)>Nos créations</a></li>
      <li><a href="boutique.html"$(cur boutique)>Boutique</a></li>
      <li><a href="journal.html"$(cur journal)>Journal</a></li>
      <li><a href="professionnels.html"$(cur pro)>Espace pro</a></li>
      <li><a href="contact.html"$(cur contact)>Contact</a></li>
    </ol>
    <div class="menu-mobile__pied">
      <a href="suivi.html">Suivre une commande</a>
      <a href="compte.html">Mon compte</a>
      <span><span style="color:var(--or)">FR</span> · EN</span>
    </div>
  </div>

  <div class="recherche" id="recherche" role="dialog" aria-modal="true" aria-labelledby="titre-recherche" hidden>
    <div class="recherche__boite">
      <h2 class="sr-only" id="titre-recherche">Recherche du site</h2>
      <div class="recherche__champ">
        <svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>
        <label class="sr-only" for="q">Rechercher</label>
        <input id="q" type="search" placeholder="Rechercher un parfum, un récit, une page…" autocomplete="off">
        <button class="fermer-recherche" type="button" aria-label="Fermer la recherche">Fermer</button>
      </div>
      <p class="recherche__titre">Suggestions</p>
      <ul class="recherche__resultats">
        <li><a href="gowe.html"><span>Création</span>GOWE — Une mémoire que l'on porte</a></li>
        <li><a href="creations.html"><span>Créations</span>Nos créations</a></li>
        <li><a href="boutique.html"><span>Boutique</span>Boutique : parfums, coffrets, échantillons</a></li>
        <li><a href="suivi.html"><span>Service client</span>Suivre une commande</a></li>
        <li><a href="maison.html"><span>Maison</span>Composer avec la mémoire</a></li>
        <li><a href="journal.html"><span>Journal</span>Récits de la Maison</a></li>
        <li><a href="professionnels.html"><span>Professionnels</span>Espace professionnel</a></li>
        <li><a href="contact.html"><span>Service client</span>Écrire à la Maison</a></li>
        <li><a href="compte.html"><span>Compte</span>Mon compte et mes commandes</a></li>
      </ul>
      <p class="recherche__vide" hidden>Aucun résultat. Essayez « GOWE », « Maison » ou « Journal ».</p>
    </div>
  </div>

  <main id="contenu">
EOF
# Contenu de la page, sans les lignes de métadonnées
grep -v '^<!-- \(titre\|description\|actif\|retour\):' "$fichier"
cat <<'EOF'
  </main>

  <footer class="pied">
    <div class="pied__haut">
      <div class="pied__marque">
        <img src="assets/img/logo-or.png" alt="JARAAF" width="878" height="1191" loading="lazy">
        <p>Les parfums de la mémoire</p>
      </div>
      <div class="pied__colonnes">
        <nav class="pied__groupe" aria-labelledby="p-maison"><details open><summary><h2 id="p-maison">Maison</h2></summary>
          <ul><li><a href="maison.html">La Maison</a></li><li><a href="creations.html">Nos créations</a></li><li><a href="journal.html">Journal</a></li></ul></details></nav>
        <nav class="pied__groupe" aria-labelledby="p-service"><details open><summary><h2 id="p-service">Service client</h2></summary>
          <ul><li><a href="contact.html">Contact</a></li><li><a href="suivi.html">Suivre une commande</a></li><li><a href="#">Livraisons et retours</a></li><li><a href="#">Questions fréquentes</a></li></ul></details></nav>
        <nav class="pied__groupe" aria-labelledby="p-pro"><details open><summary><h2 id="p-pro">Professionnels</h2></summary>
          <ul><li><a href="professionnels.html">Espace professionnel</a></li><li><a href="contact.html">Presse</a></li><li><a href="#" class="a-confirmer" data-note="Points de vente à fournir">Points de vente</a></li></ul></details></nav>
        <div class="pied__lettre">
          <h2>La lettre de la Maison</h2>
          <p>Récits, lancements et invitations.</p>
          <form class="form-lettre form-lettre--pied" novalidate>
            <div class="champ">
              <label class="sr-only" for="courriel-pied">Adresse e-mail</label>
              <input id="courriel-pied" name="courriel" type="email" autocomplete="email" placeholder="adresse@email.com" required>
              <button type="submit" aria-label="S'inscrire à la lettre"><span class="fleche"></span></button>
            </div>
            <p class="pied__mention">En vous inscrivant, vous acceptez notre politique de confidentialité.</p>
            <p class="message-form" role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </div>
    <div class="pied__bas">
      <span>© 2026 JARAAF · <a href="#">Mentions légales</a> · <a href="#">CGV</a> · <a href="#">Confidentialité</a> · <a href="#">Cookies</a></span>
      <span class="a-confirmer" data-note="Prototype : Carte · PayPal · Apple Pay — Wave et Orange Money (bientôt)">Carte bancaire · autres moyens de paiement à confirmer</span>
      <span class="selecteur" data-note="Architecture multidevise : autres devises activables depuis le back-office">France · EUR € · Français · <a href="admin/connexion.html" style="text-decoration:underline">Administration</a></span>
    </div>
  </footer>

  <aside class="cookies" id="cookies" aria-labelledby="titre-cookies" role="dialog" aria-modal="false">
    <h2 id="titre-cookies">Votre confidentialité</h2>
    <p>Nous utilisons des cookies nécessaires au fonctionnement du site et, avec votre accord, des cookies de mesure d'audience. Vous pouvez modifier votre choix à tout moment.</p>
    <div class="cookies__actions">
      <button class="refuser" type="button">Tout refuser</button>
      <button class="accepter" type="button">Tout accepter</button>
      <button class="preferences" type="button">Personnaliser</button>
    </div>
  </aside>

  <dialog class="ajout" id="ajout" aria-labelledby="titre-ajout">
    <div class="ajout__tete">
      <h2 id="titre-ajout"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Ajouté à votre panier</h2>
      <button class="ajout__fermer" type="button" data-fermer aria-label="Fermer">×</button>
    </div>
    <div class="ajout__article">
      <img src="" alt="" width="72" height="88">
      <div><p class="ajout__nom"></p><p class="ajout__detail"></p><p class="ajout__prix"></p></div>
    </div>
    <p class="ajout__total"><span>Sous-total (<span data-ajout-nb>0</span> article<span data-ajout-pl>s</span>)</span><b data-ajout-total></b></p>
    <a class="btn btn--plein ajout__voir" href="panier.html">Voir le panier</a>
    <button class="lien-simple ajout__continuer" type="button" data-fermer>Continuer mes achats <span class="fleche"></span></button>
  </dialog>

  <div class="conseiller" data-conseiller data-note="Démonstration : réponses préenregistrées, sans IA. Version finale : assistant IA (Claude) répondant uniquement à partir des informations validées par la Maison, via une fonction serveur.">
    <button class="conseiller__bulle" type="button" aria-expanded="false" aria-controls="conseiller-panneau" data-conseiller-ouvrir>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v10H9l-5 4v-14z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/></svg>
      <span>Conseiller</span>
    </button>
    <section class="conseiller__panneau" id="conseiller-panneau" aria-labelledby="conseiller-titre" hidden>
      <header class="conseiller__tete">
        <div>
          <h2 id="conseiller-titre">Conseiller JARAAF</h2>
          <p>Démonstration · réponses préenregistrées</p>
        </div>
        <button class="conseiller__fermer" type="button" aria-label="Fermer le conseiller" data-conseiller-fermer>×</button>
      </header>
      <div class="conseiller__fil" role="log" aria-live="polite" data-conseiller-fil></div>
      <div class="conseiller__choix" data-conseiller-choix></div>
      <form class="conseiller__saisie" data-conseiller-form>
        <label class="sr-only" for="conseiller-message">Votre question</label>
        <input id="conseiller-message" type="text" placeholder="Posez votre question…" autocomplete="off">
        <button type="submit" aria-label="Envoyer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
      </form>
      <p class="conseiller__mention">Les réponses s'appuieront uniquement sur les informations validées par la Maison.</p>
    </section>
  </div>
  <div class="toast" role="status" aria-live="polite"></div>
  <button class="bascule-notes" type="button" aria-pressed="false">Annotations</button>
  <script src="assets/js/maquette.js" defer></script>
</body>
</html>
EOF
  } > "$dest/$nom.html"
  echo "  maquette/$nom.html"
done
