# 🌓 Dark Mode - Documentation

## Implémentation Complète

Le dark mode a été ajouté à l'ensemble de l'application LinkedIn Architect avec **next-themes** pour une gestion optimale.

## ✅ Fonctionnalités

### Toggle Dark Mode
- **Bouton de basculement** présent dans toutes les navigations
- **Icônes dynamiques**: Soleil (☀️) en mode clair, Lune (🌙) en mode sombre
- **Détection automatique** du thème système de l'utilisateur
- **Persistance** du choix de l'utilisateur (stocké dans localStorage)

### Pages supportées
- ✅ **Page d'accueil** (`/`)
- ✅ **Création de post** (`/create`)
- ✅ **Résultats** (`/results`)
- ✅ **Banque d'inspiration** (`/bank`)

## 🎨 Palette de couleurs

### Mode Clair (Light)
- **Fond principal**: `from-slate-50 to-slate-100`
- **Cartes**: `bg-white`
- **Texte principal**: `text-slate-900`
- **Texte secondaire**: `text-slate-600`
- **Bordures**: `border-slate-200`

### Mode Sombre (Dark)
- **Fond principal**: `dark:from-slate-900 dark:to-slate-800`
- **Cartes**: `dark:bg-slate-800`
- **Texte principal**: `dark:text-white`
- **Texte secondaire**: `dark:text-slate-300`
- **Bordures**: `dark:border-slate-700`

## 🔧 Implémentation Technique

### 1. Composants créés

#### `components/theme-provider.tsx`
Provider wrapper pour next-themes avec configuration:
- Attribute: `class`
- Support système activé
- Transitions désactivées pour éviter les flashs

#### `components/theme-toggle.tsx`
Bouton de basculement avec:
- Gestion du mounting côté client
- Icônes Lucide React (Sun/Moon)
- Styles adaptés au thème actuel

#### `components/nav-bar.tsx`
Composant de navigation réutilisable avec:
- Support dark mode intégré
- Toggle de thème toujours visible
- Props flexibles pour personnalisation

### 2. Configuration

**`app/layout.tsx`**
```tsx
<html lang="fr" suppressHydrationWarning>
  <body>
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  </body>
</html>
```

**`tailwind.config.js`**
```js
darkMode: 'class'
```

### 3. Classes Tailwind utilisées

Toutes les couleurs utilisent le pattern:
```tsx
className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
```

## 🎯 Éléments stylés

### Navigation
- Fond avec blur et transparence
- Bordures adaptatives
- Icônes avec couleurs thématiques

### Cartes et Sections
- Arrière-plans contrastés
- Ombres adaptées au thème
- Bordures visibles dans les deux modes

### Formulaires
- Inputs avec fond adapté
- Bordures claires
- Focus states optimisés
- Placeholders lisibles

### Boutons
- Primaires: Bleu avec variations
- Secondaires: Slate avec contraste
- Hover states distincts
- États disabled cohérents

### Badges et Tags
- Couleurs pastel en clair
- Versions assombries en mode sombre
- Texte toujours lisible

### Alertes et Tips
- Fond coloré avec transparence
- Bordures assorties
- Texte contrasté

## 🚀 Utilisation

### Pour l'utilisateur
1. Cliquez sur l'icône Soleil/Lune dans la navigation
2. Le thème bascule instantanément
3. Le choix est sauvegardé automatiquement

### Pour le développeur

**Ajouter le dark mode à un nouveau composant:**
```tsx
// Toujours ajouter dark: pour chaque couleur
<div className="bg-white dark:bg-slate-800">
  <h1 className="text-slate-900 dark:text-white">Titre</h1>
  <p className="text-slate-600 dark:text-slate-300">Texte</p>
</div>
```

**Utiliser le hook useTheme:**
```tsx
import { useTheme } from 'next-themes';

function MyComponent() {
  const { theme, setTheme } = useTheme();
  
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Toggle
    </button>
  );
}
```

## ✨ Avantages

### UX
- **Confort visuel** réduit la fatigue oculaire
- **Économie d'énergie** sur écrans OLED
- **Préférence utilisateur** respectée
- **Cohérence** avec le système d'exploitation

### Technique
- **Performance** pas d'impact sur les temps de chargement
- **SSR compatible** avec suppressHydrationWarning
- **Maintenance** classes Tailwind faciles à gérer
- **Évolutif** facile d'ajouter de nouvelles pages

## 🔍 Points d'attention

### Contraste
- Tous les textes respectent WCAG AA
- Ratio de contraste > 4.5:1
- Testés dans les deux modes

### Transitions
- Désactivées pour éviter les flashs
- Changement instantané du thème
- Smooth pour les interactions hover

### Compatibilité
- ✅ Chrome/Edge
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

## 📝 Checklist pour nouvelles pages

Quand vous ajoutez une nouvelle page:

- [ ] Importer et utiliser `<NavBar />` ou ajouter `<ThemeToggle />`
- [ ] Ajouter `dark:` classes pour tous les backgrounds
- [ ] Ajouter `dark:` classes pour tous les textes
- [ ] Ajouter `dark:` classes pour toutes les bordures
- [ ] Tester visuellement dans les deux modes
- [ ] Vérifier le contraste des textes
- [ ] Valider les états hover/focus
- [ ] Tester sur mobile

## 🎓 Ressources

- [next-themes documentation](https://github.com/pacocoursey/next-themes)
- [Tailwind Dark Mode](https://tailwindcss.com/docs/dark-mode)
- [WCAG Contrast Checker](https://webaim.org/resources/contrastchecker/)

---

**Dark mode ajouté le**: 1 Novembre 2025  
**Version**: 1.0.0  
**Dépendances**: `next-themes@^0.2.1`
