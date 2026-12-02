# Janna Auto — Showroom de véhicules premium

Site vitrine moderne et premium pour le showroom **Janna Auto** (Alger),
réalisé en **HTML5 sémantique, CSS3 natif et JavaScript vanilla** —
sans React, sans framework, sans build step.

## Structure

```
.
├── index.html          # Page unique (SPA-like, ancres de navigation)
├── css/
│   └── style.css       # Design system complet (variables, responsive, animations)
├── js/
│   └── main.js         # Données du stock + interactions (filtres, modal, slider, formulaire)
└── images/             # Visuels du showroom et des véhicules
```

## Fonctionnalités

- Hero plein écran avec statistiques animées (compteurs)
- Collection de véhicules filtrable (Tous / Berlines / SUV / Sportives)
- Fiche détaillée par véhicule en modal (specs, équipements, prix)
- Bouton « Essai » qui pré-remplit le formulaire de contact
- Services, à propos, étapes, témoignages (slider auto + swipe tactile)
- Formulaire de contact avec validation JS et état de succès
- Menu mobile, scrollspy, animations au scroll, bouton retour en haut, WhatsApp
- 100 % responsive (mobile / tablette / desktop), `prefers-reduced-motion` respecté

## Personnalisation rapide

- **Inventaire** : modifiez le tableau `CARS` en tête de `js/main.js`
  (nom, prix, année, kilométrage, photos dans `images/`, etc.)
- **Coordonnées** : recherchez `+213`, `janna-auto.dz` et l'adresse dans
  `index.html` (header, section contact, footer, WhatsApp)
- **Couleurs / typos** : variables CSS dans `:root` de `css/style.css`
- **Envoi réel du formulaire** : le submit est simulé dans `initContactForm()`
  (`js/main.js`) — remplacez le `setTimeout` par un `fetch()` vers votre
  backend ou un service type Formspree / EmailJS

## Lancement

Aucune dépendance : ouvrez `index.html` directement, ou servez le dossier :

```bash
python3 -m http.server 8000 --bind 0.0.0.0
# puis http://localhost:8000
```