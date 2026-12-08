#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# JARAAF — assemble les écrans du back-office (maquette).
#
# Chaque écran est écrit dans src/admin/<nom>.html (contenu de la zone
# principale uniquement, précédé de commentaires de métadonnées) ; ce script
# y ajoute la barre latérale, la barre supérieure et les scripts, puis écrit
# maquette/admin/<nom>.html.
#
#   <!-- titre: Titre de l'onglet -->
#   <!-- actif: tableau|commandes|produits|clients|partenaires|stocks|livraisons|finances|rapports|marketing|contenus|parametres -->
#   <!-- seule: oui -->   (facultatif : page sans barre latérale, ex. connexion)
#
# Usage : bash outils/generer-admin.sh     (depuis la racine du dépôt)
# ---------------------------------------------------------------------------
set -euo pipefail
racine="$(cd "$(dirname "$0")/.." && pwd)"
src="$racine/src/admin"
dest="$racine/maquette/admin"
mkdir -p "$dest"

meta() { sed -n "s/^<!-- $1: \(.*\) -->$/\1/p" "$2" | head -n1; }
cur()  { [ "$actif" = "$1" ] && printf ' aria-current="page"' || true; }
ico()  { printf '<svg viewBox="0 0 24 24" aria-hidden="true">%s</svg>' "$1"; }

for fichier in "$src"/*.html; do
  nom="$(basename "$fichier" .html)"
  titre="$(meta titre "$fichier")"
  actif="$(meta actif "$fichier")"
  seule="$(meta seule "$fichier")"

  {
cat <<EOF
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${titre} · Back-office JARAAF</title>
  <meta name="theme-color" content="#0E0C0A">
  <link rel="icon" href="../assets/img/embleme-or.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/maquette.css">
  <link rel="stylesheet" href="../assets/css/admin.css">
</head>
<body class="admin" data-page="${nom}">
  <!-- Fichier généré par outils/generer-admin.sh à partir de src/admin/${nom}.html : modifier la source, pas ce fichier. -->
EOF

if [ "$seule" = "oui" ]; then
  grep -v '^<!-- \(titre\|actif\|seule\): ' "$fichier"
else
cat <<EOF
  <a class="skip" href="#contenu">Aller au contenu</a>
  <aside class="a-lateral" id="a-lateral" aria-label="Navigation du back-office">
    <a class="a-lateral__marque" href="index.html">
      <img src="../assets/img/logo-or.png" alt="JARAAF" width="44" height="44">
      <span>JARAAF<small>Back-office</small></span>
    </a>
    <nav class="a-menu">
      <ul><li><a href="index.html"$(cur tableau)>$(ico '<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-3H4zM14 7h6V4h-6z"/>')Tableau de bord</a></li></ul>
      <p>Ventes</p>
      <ul>
        <li><a href="commandes.html"$(cur commandes)>$(ico '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>')Commandes</a></li>
        <li><a href="produits.html"$(cur produits)>$(ico '<path d="M9 3h6v3H9zM7 8h10v13H7z"/>')Produits</a></li>
        <li><a href="clients.html"$(cur clients)>$(ico '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>')Clients</a></li>
        <li><a href="partenaires.html"$(cur partenaires)>$(ico '<path d="M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18"/>')Partenaires</a></li>
      </ul>
      <p>Opérations</p>
      <ul>
        <li><a href="stocks.html"$(cur stocks)>$(ico '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>')Stocks</a></li>
        <li><a href="livraisons.html"$(cur livraisons)>$(ico '<path d="M2 7h11v9H2zM13 10h4l3 3v3h-7z"/><circle cx="6" cy="17.5" r="1.6"/><circle cx="16.5" cy="17.5" r="1.6"/>')Livraisons</a></li>
      </ul>
      <p>Finance</p>
      <ul>
        <li><a href="finances.html"$(cur finances)>$(ico '<rect x="3" y="6" width="18" height="13" rx="1"/><path d="M3 10h18"/>')Facturation et finances</a></li>
        <li><a href="rapports.html"$(cur rapports)>$(ico '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>')Rapports</a></li>
      </ul>
      <p>Contenu</p>
      <ul>
        <li><a href="marketing.html"$(cur marketing)>$(ico '<path d="M3 11v2l13 5V6zM16 9a3 3 0 0 1 0 6M6 13v5h3"/>')Marketing</a></li>
        <li><a href="contenus.html"$(cur contenus)>$(ico '<path d="M5 3h10l4 4v14H5z"/><path d="M9 12h6M9 16h6"/>')Contenus (CMS)</a></li>
      </ul>
      <p>Système</p>
      <ul><li><a href="parametres.html"$(cur parametres)>$(ico '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>')Paramètres et sécurité</a></li></ul>
    </nav>
    <div class="a-lateral__pied">
      <span class="a-avatar" aria-hidden="true">D</span>
      <span>Compte de démonstration<small class="a-confirmer" data-note="Prototype : « Aïssatou Sarr — Super admin » (personne fictive). Les comptes réels seront créés par la Maison.">Rôle : Super admin</small></span>
      <a class="a-icone" href="connexion.html" aria-label="Se déconnecter">$(ico '<path d="M15 4h4v16h-4M10 16l-4-4 4-4M6 12h10"/>')</a>
    </div>
  </aside>

  <div class="a-zone">
    <header class="a-haut">
      <button class="a-icone a-burger" type="button" aria-controls="a-lateral" aria-expanded="false" aria-label="Ouvrir le menu">$(ico '<path d="M4 7h16M4 12h16M4 17h16"/>')</button>
      <button class="a-recherche" type="button" data-ouvrir-recherche>
        $(ico '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>')
        <span>Rechercher un module, une commande, un client…</span><kbd>Ctrl K</kbd>
      </button>
      <span class="a-mention">Maquette · aucune donnée réelle</span>
      <a class="a-icone" href="../index.html" aria-label="Voir le site public" title="Voir le site">$(ico '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>')</a>
      <button class="a-icone" type="button" data-notifs aria-label="Notifications" aria-expanded="false">$(ico '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>')</button>
      <div class="a-notifs" hidden data-notifs-panneau><p class="a-notifs__titre">Notifications</p><p class="a-vide-petit">Aucune notification. Les alertes (nouvelles commandes, stock faible, demandes partenaires) apparaîtront ici.</p></div>
    </header>

    <main class="a-contenu" id="contenu">
EOF
grep -v '^<!-- \(titre\|actif\|seule\): ' "$fichier"
cat <<EOF
    </main>
  </div>

  <div class="a-voile" data-voile hidden></div>
  <dialog class="a-dialogue a-dialogue--recherche" id="a-recherche" aria-labelledby="titre-a-recherche">
    <h2 class="sr-only" id="titre-a-recherche">Recherche globale</h2>
    <div class="a-recherche__champ">$(ico '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>')<label class="sr-only" for="a-q">Rechercher</label><input id="a-q" type="search" placeholder="Module, commande, client, produit…" autocomplete="off"><button type="button" data-fermer>Échap</button></div>
    <ul class="a-recherche__liste">
      <li><a href="index.html">Tableau de bord</a></li><li><a href="commandes.html">Commandes</a></li><li><a href="produits.html">Produits</a></li><li><a href="produit.html">Fiche produit — GOWE</a></li><li><a href="clients.html">Clients</a></li><li><a href="partenaires.html">Partenaires et distributeurs</a></li><li><a href="stocks.html">Stocks</a></li><li><a href="livraisons.html">Livraisons, zones et tarifs</a></li><li><a href="finances.html">Facturation et finances</a></li><li><a href="rapports.html">Rapports</a></li><li><a href="marketing.html">Marketing : codes promo, campagnes, lettre</a></li><li><a href="contenus.html">Contenus du site (CMS)</a></li><li><a href="parametres.html">Paramètres et sécurité</a></li>
    </ul>
    <p class="a-recherche__vide" hidden>Aucun résultat. La recherche dans les commandes et les clients sera active avec les données réelles.</p>
  </dialog>
EOF
fi

cat <<'EOF'

  <div class="toast" role="status" aria-live="polite"></div>
  <button class="bascule-notes" type="button" aria-pressed="false">Annotations</button>
  <script src="../assets/js/admin.js" defer></script>
</body>
</html>
EOF
  } > "$dest/$nom.html"
  echo "  maquette/admin/$nom.html"
done
