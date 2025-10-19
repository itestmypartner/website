# Test de Fidélité

Application web statique en français permettant d'évaluer un score de fidélité via un questionnaire simple.

## Fonctionnalités
- **Formulaire en 3 étapes**: conditions → inscription → questionnaire → résultats.
- **Calcul du score** avec catégories et description.
- **Envoi des réponses** via EmailJS (sans backend).
- **Accessibilité améliorée**: balises sémantiques, fieldsets/legend pour radios, lien d’évitement, `aria-live`, focus visibles.
- **Responsive** et UI moderne.

## Structure du projet
- `index.html` — Page principale et sections (conditions, inscription, test, résultats).
- `styles.css` — Styles (animations, responsive, focus visibles, .sr-only, skip link).
- `app.js` — Logique (progression, calcul, intégration EmailJS, annonces ARIA).

## Prérequis
- Compte EmailJS (gratuit) et service/modèle configurés.
- Clé publique EmailJS.

## Configuration EmailJS
Dans `index.html` et `app.js`:
- Librairie EmailJS chargée via CDN.
- Initialisation dans `app.js`:
  ```js
  emailjs.init('VOTRE_CLE_PUBLIQUE');
  ```
- Envoi:
  ```js
  emailjs.send('votre_service_id', 'votre_template_id', templateParams)
  ```
- Important: ajoutez votre domaine GitHub Pages dans les origines autorisées EmailJS (ex: `https://<utilisateur>.github.io` et `https://<utilisateur>.github.io/fideltest/`).

## Lancer en local
Ouvrez simplement `index.html` dans un navigateur moderne. Pour éviter des problèmes CORS, vous pouvez servir un petit serveur local (ex: VS Code Live Server).

## Déploiement sur GitHub Pages
1. Créez un dépôt GitHub (public recommandé), par ex. `fideltest`.
2. Initialisez Git et poussez:
   ```powershell
   git init -b main
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/<utilisateur>/fideltest.git
   git push -u origin main
   ```
3. Activez Pages: dépôt → `Settings` → `Pages` → Source "Deploy from a branch" → Branch `main` / dossier `/ (root)`.
4. Accédez à: `https://<utilisateur>.github.io/fideltest/`.
5. Configurez EmailJS pour ce domaine si nécessaire.

## Personnalisation
- Questions/points: modifiez les radios et `data-points` dans `index.html` et la logique si besoin dans `app.js` (`calculateScore()`).
- Styles: ajustez variables de couleur, contrastes et animations dans `styles.css`.

## Accessibilité
- Lien d’évitement: `Aller au contenu principal`.
- Landmarks: `<main>`.
- Groupement des radios: `<fieldset>` + `<legend>`.
- `aria-live` pour chargement et annonce des résultats.
- Focus visibles via `:focus-visible`.

## Licence
Libre d’utilisation pour usage personnel et éducatif. Adaptez selon vos besoins.
