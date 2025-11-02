# 📋 Changelog - LinkedIn Architect

## [1.1.0] - 2025-11-01

### ✨ Ajout du Dark Mode

#### Nouvelles fonctionnalités
- **Toggle Dark Mode** disponible dans toutes les pages
- **Détection automatique** du thème système de l'utilisateur  
- **Persistance** du choix utilisateur via localStorage
- **Transition fluide** entre les modes clair et sombre

#### Composants créés
- `components/theme-provider.tsx` - Provider next-themes
- `components/theme-toggle.tsx` - Bouton de basculement
- `components/nav-bar.tsx` - Navigation réutilisable avec toggle

#### Pages mises à jour
- ✅ Page d'accueil (`/`)
- ✅ Création de post (`/create`)  
- ✅ Résultats (`/results`)
- ✅ Banque d'inspiration (`/bank`)

#### Améliorations UX
- Confort visuel amélioré pour les sessions prolongées
- Réduction de la fatigue oculaire
- Économie d'énergie sur écrans OLED
- Respect des préférences utilisateur

#### Technique
- Nouvelle dépendance: `next-themes@^0.2.1`
- Classes Tailwind dark: appliquées sur tous les éléments
- Palette de couleurs cohérente (slate)
- Contraste WCAG AA respecté

#### Documentation
- `DARK_MODE.md` - Guide complet du dark mode
- `README.md` - Mise à jour des fonctionnalités

---

## [1.0.0] - 2025-11-01

### 🚀 Version initiale

#### Fonctionnalités principales
- Génération de posts LinkedIn via OpenAI GPT-4
- 3 variantes par génération (émotionnelle, rationnelle, impactante)
- Cadrage émotionnel et stratégique
- Banque d'inspiration
- Scores de persuasion
- Export JSON

#### Pages
- Page d'accueil avec présentation
- Interface de création de post
- Affichage des résultats
- Gestion de la banque d'inspiration

#### Stack
- Next.js 15
- TypeScript
- Tailwind CSS 4
- OpenAI API
- LocalStorage

#### Documentation
- `README.md` - Documentation complète
- `SETUP.md` - Guide d'installation
