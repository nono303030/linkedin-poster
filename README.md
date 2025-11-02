# 🚀 LinkedIn Architect

Application web intelligente pour créer des posts LinkedIn impactants et authentiques, alignés sur votre personal branding.

## ✨ Fonctionnalités

### 🎯 Cadrage Stratégique
- **Questions émotionnelles et contextuelles** pour structurer votre pensée
- Sélection de l'émotion principale (curiosité, fierté, gratitude, inspiration, etc.)
- Définition de l'audience cible et des objectifs
- Positionnement dans le funnel (TOFU/MOFU/BOFU)

### 🤖 Génération IA
- **3 variantes de posts** générées automatiquement:
  - Version **émotionnelle** (storytelling, connexion humaine)
  - Version **rationnelle** (arguments logiques, données)
  - Version **impactante** (directe, énergique, actionnable)
- Analyse du style et du ton
- Score de persuasion (0-100)
- Powered by OpenAI GPT-4

### 📚 Banque d'Inspiration
- Sauvegarde de posts LinkedIn inspirants
- Organisation par thème, émotion, funnel
- Recherche et filtres avancés
- Import par URL ou copier-coller

### 🎨 Interface Moderne
- Design minimaliste inspiré de Notion/Waalaxy
- **Mode sombre complet** avec détection automatique du système
- Expérience utilisateur fluide et intuitive
- Responsive et accessible
- Animations subtiles

## 🛠️ Stack Technique

- **Framework**: Next.js 15 + TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Theme**: next-themes (dark mode)
- **AI**: OpenAI GPT-4 Turbo
- **Storage**: LocalStorage (client-side)
- **Deployment**: Vercel ready

## 📦 Installation

1. **Clone le repository**
```bash
git clone <repository-url>
cd linkedinpost
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**

Créez un fichier `.env.local` à la racine du projet:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

Pour obtenir votre clé API OpenAI:
- Allez sur [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- Créez un nouveau projet si nécessaire
- Générez une nouvelle clé API
- Ajoutez des crédits à votre compte OpenAI

4. **Lancer le serveur de développement**
```bash
npm run dev
```

5. **Ouvrir l'application**

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📖 Guide d'Utilisation

### Créer un Post

1. **Page d'accueil** → Cliquez sur "Créer un post"

2. **Zone d'inspiration** (optionnel)
   - Ajoutez des posts LinkedIn qui vous inspirent
   - Par URL ou copier-coller
   - Utilisés pour analyser le style

3. **Cadrage émotionnel**
   - Sélectionnez l'émotion principale
   - Définissez l'idée centrale (requis)
   - Choisissez l'audience cible
   - Positionnez dans le funnel
   - Ajoutez du contexte personnel (optionnel)

4. **Paramètres avancés**
   - Réglez l'énergie émotionnelle (1-10)
   - Choisissez la tonalité (rationnelle/émotionnelle/impactante)
   - Sélectionnez le style (storytelling, témoignage, etc.)

5. **Génération**
   - Cliquez sur "Générer mon post"
   - Attendez 10-20 secondes
   - Recevez 3 variantes de posts

6. **Résultats**
   - Consultez le post principal et les variantes
   - Analysez les scores de persuasion
   - Copiez, enregistrez ou exportez

### Gérer la Banque d'Inspiration

- **Ajouter un post**: Cliquez sur "+ Ajouter un post" et remplissez les champs
- **Rechercher**: Utilisez la barre de recherche
- **Filtrer**: Par funnel ou émotion
- **Supprimer**: Cliquez sur l'icône de poubelle

## 🏗️ Structure du Projet

```
linkedinpost/
├── app/
│   ├── api/
│   │   └── generate-post/
│   │       └── route.ts          # API OpenAI
│   ├── bank/
│   │   └── page.tsx              # Banque d'inspiration
│   ├── create/
│   │   └── page.tsx              # Création de post
│   ├── results/
│   │   └── page.tsx              # Résultats
│   ├── globals.css               # Styles globaux
│   ├── layout.tsx                # Layout principal
│   └── page.tsx                  # Page d'accueil
├── components/                   # Composants réutilisables
├── lib/
│   ├── types.ts                  # Définitions TypeScript
│   └── utils.ts                  # Fonctions utilitaires
├── public/                       # Assets statiques
└── package.json
```

## 🎯 Roadmap / Améliorations Futures

- [ ] **Authentification utilisateur** (Firebase/Clerk)
- [ ] **Base de données cloud** (Firestore/Supabase)
- [ ] **Analyse LinkedIn** via API LinkedIn
- [ ] **Planification de posts** avec calendrier
- [ ] **Templates de posts** prédéfinis
- [ ] **A/B testing** de différentes versions
- [ ] **Analytics** sur les performances des posts
- [ ] **Export vers Notion** automatique
- [ ] **Suggestions de hashtags** IA
- [ ] **Collaboration** multi-utilisateurs

## 🚀 Déploiement

### Vercel (Recommandé)

1. Push votre code sur GitHub
2. Connectez-vous à [Vercel](https://vercel.com)
3. Importez votre repository
4. Ajoutez la variable d'environnement `OPENAI_API_KEY`
5. Déployez !

### Autres Plateformes

L'application est compatible avec:
- Netlify
- Railway
- Render
- AWS Amplify

## 💡 Conseils d'Utilisation

### Pour de Meilleurs Résultats

1. **Soyez spécifique** dans l'idée centrale
2. **Ajoutez du contexte personnel** pour plus d'authenticité
3. **Testez différentes émotions** pour le même message
4. **Collectez des posts inspirants** régulièrement
5. **Personnalisez toujours** le post généré avant publication

### Meilleures Pratiques LinkedIn

- Publiez aux heures de forte activité (8h-10h, 17h-19h)
- Répondez rapidement aux premiers commentaires
- Utilisez 3-5 hashtags pertinents maximum
- Gardez les paragraphes courts (2-3 lignes)
- Incluez un appel à l'action clair

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer:

1. Fork le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📝 License

Ce projet est sous licence MIT.

## 🙋 Support

Pour toute question ou problème:
- Ouvrez une issue sur GitHub
- Contactez le développeur

## 🎓 Crédits

Développé avec ❤️ pour améliorer le personal branding sur LinkedIn.

**Technologies utilisées:**
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [OpenAI](https://openai.com/)
- [Lucide Icons](https://lucide.dev/)
