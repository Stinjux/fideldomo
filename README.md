# Site Web — Fidel Domotique

Site vitrine professionnel statique (HTML/CSS/JS, aucune dépendance) reconstruit à partir de
l’ancien site WordPress `fideldomotique.wordpress.com`.

## Contenu

| Page | Adresse |
|---|---|
| Accueil | `/` |
| Services C.C.M. (alertes SMS, Schneider Electric) | `/services-ccm/` |
| Industriel | `/industriel/` |
| Industries alimentaires | `/industries-alimentaires/` |
| Agricole | `/agricole/` |
| Résidentiel | `/residentiel/` |
| Projets réalisés (galerie filtrable + visionneuse) | `/projets-realises/` |
| Soumission en ligne (formulaire en 3 étapes) | `/soumission/` |
| Contact (carte + formulaire) | `/contact/` |
| Politique de confidentialité (Loi 25) | `/politique-de-confidentialite/` |

Inclus : `sitemap.xml`, `robots.txt`, données structurées Schema.org (LocalBusiness, Service,
BreadcrumbList), balises Open Graph, image de partage, favicon, page 404, redirections 301 des
anciennes adresses WordPress (`_redirects` pour Netlify, `.htaccess` pour Apache).

## Bilinguisme et Charte de la langue française

Le site est bilingue, dans le respect de l'article 52 de la Charte de la langue française
(une version anglaise est permise si la version française est accessible dans des conditions
au moins équivalentes) :

- **Le français est la version par défaut**, à la racine (`/`). L'anglais est sous `/en/`.
- **Aucune redirection automatique** selon la langue du navigateur : tout le monde arrive en français.
- **Chaque page anglaise a son équivalent français** au contenu équivalent (`ROUTES` dans `build/lib.mjs`).
  La génération **échoue** si une page anglaise n'a pas d'équivalent français déclaré.
- Lien de changement de langue sur chaque page (barre du haut, menu mobile, pied de page).
- Les formulaires anglais envoient les mêmes champs que les formulaires français, avec « Langue : Anglais ».
- En cas de divergence, la politique de confidentialité française prévaut (mentionné dans la version anglaise).

Pour ajouter une page : créer la page française dans `build/pages/`, son équivalent anglais dans
`build/pages/en/`, et déclarer la paire dans `ROUTES`.

## Modifier le site

Les pages HTML sont **générées**. Ne pas modifier les fichiers `.html` directement :

1. Coordonnées, téléphone, licence RBQ, NEQ, courriel du formulaire : `build/lib.mjs` (objet `SITE`).
2. Textes de chaque page : `build/pages/*.mjs` (français) et `build/pages/en/*.mjs` (anglais).
3. Styles : `assets/css/style.css` — Animations et formulaires : `assets/js/main.js`.
4. Régénérer :

```bash
node build/build.mjs
```

Le téléphone, le numéro RBQ et le NEQ s’affichent automatiquement partout (en-tête mobile,
pied de page, données structurées) dès qu’ils sont remplis.

## Formulaires (soumission et contact)

Les formulaires sont envoyés par [FormSubmit](https://formsubmit.co) vers l’adresse définie dans
`SITE.formEndpoint`. **Lors du tout premier envoi, FormSubmit envoie un courriel d’activation
à cette adresse : il faut cliquer sur le lien pour activer la réception.** En cas d’échec d’envoi,
le visiteur se voit proposer un lien courriel prérempli.

## Mise en ligne sur Railway (recommandé)

Railway détecte automatiquement un site statique (`index.html` à la racine) et le sert avec Caddy,
en utilisant le fichier `Caddyfile` de ce dépôt : redirections 301 des anciennes adresses WordPress,
`www` → domaine principal, cache des images, fichiers internes (`build/`, README) non servis.

1. Railway → *New Project → Deploy from GitHub repo* → `fideldomo`.
2. *Variables* : `PORT` = `8080`.
3. *Settings → Networking* : *Generate Domain* (port **8080**), puis *Custom Domain* :
   `fideldomotique.com` et `www.fideldomotique.com`. Créer chez WordPress.com les
   enregistrements DNS indiqués par Railway (ne pas toucher aux MX/TXT du courriel).

## Autres hébergeurs

N’importe quel hébergement statique convient (Netlify, Cloudflare Pages, GitHub Pages, hébergeur
Apache). Publier le contenu de ce dossier à la racine du domaine `fideldomotique.com`, sans le
dossier `build/` si désiré. Après la mise en ligne, soumettre `https://fideldomotique.com/sitemap.xml`
dans Google Search Console et créer/mettre à jour la fiche Google Business Profile avec la même
adresse.

Aperçu local :

```bash
python3 -m http.server 8080
```
