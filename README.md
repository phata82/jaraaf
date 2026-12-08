# JARAAF — Les parfums de la mémoire

Site officiel et plateforme e-commerce de la maison de parfum JARAAF.
*GOWE : une mémoire que l'on porte.*

## État du projet

| Phase | Contenu | Statut |
|---|---|---|
| 1 | Analyse, architecture, arborescence, direction artistique, maquette de la page d'accueil | Livrée, en attente de validation |
| 2 | Front-office (toutes les pages publiques, FR/EN) | À venir |
| 3 | E-commerce (catalogue, panier, tunnel de commande, paiement en mode test) | À venir |
| 4 | Back-office | À venir |
| 5 | Tests et mise en production | À venir |

## Contenu

- [`docs/PHASE-1-CONCEPTION.md`](docs/PHASE-1-CONCEPTION.md) : dossier de conception.
- [`maquette/`](maquette/) : maquette HTML/CSS/JS des pages publiques (accueil, La Maison, Nos créations, fiche GOWE, Journal, article, Espace pro, Contact, Mon compte) et du parcours d'achat (Boutique, Panier, Commande en 3 étapes, Suivi de commande), sans dépendance. Le panier est conservé dans le navigateur ; aucun paiement ni aucune commande ne sont créés.
- [`maquette/admin/`](maquette/admin/) : maquette du back-office (connexion avec double authentification, tableau de bord, commandes, produits, clients, partenaires, stocks, livraisons, finances, rapports, marketing, contenus, paramètres et sécurité). Sources dans [`src/admin/`](src/admin/), assemblées par `bash outils/generer-admin.sh`. Accès : lien « Administration » en pied de page.
- [`src/pages/`](src/pages/) : contenu de chaque page ; [`outils/generer-pages.sh`](outils/generer-pages.sh) y ajoute l'en-tête et le pied communs et écrit `maquette/<page>.html`. Après une modification : `bash outils/generer-pages.sh`.

## Voir la maquette

Ouvrir `maquette/index.html` dans un navigateur. Ajouter `?notes` à l'adresse (ou cliquer sur « Annotations ») pour afficher les contenus restant à confirmer.
