# 🚀 Guide de Configuration Rapide

## Configuration de l'API OpenAI (REQUIS)

Pour que l'application fonctionne, vous devez configurer une clé API OpenAI.

### Étapes:

1. **Créer un compte OpenAI**
   - Allez sur [https://platform.openai.com/signup](https://platform.openai.com/signup)
   - Créez un compte ou connectez-vous

2. **Obtenir une clé API**
   - Allez sur [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
   - Cliquez sur "Create new secret key"
   - Donnez un nom à votre clé (ex: "LinkedIn Architect")
   - Copiez la clé (vous ne pourrez plus la voir après!)

3. **Ajouter des crédits**
   - Allez sur [https://platform.openai.com/settings/organization/billing](https://platform.openai.com/settings/organization/billing)
   - Ajoutez une méthode de paiement
   - Ajoutez des crédits (recommandé: $10-20 pour commencer)
   - Les posts coûtent environ $0.02-0.05 par génération

4. **Configurer l'application**

Créez un fichier `.env.local` à la racine du projet:

```bash
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

⚠️ **IMPORTANT**: 
- Ne partagez JAMAIS votre clé API
- Ne la commitez JAMAIS dans Git (elle est déjà dans .gitignore)
- Régénérez-la si elle est compromise

5. **Redémarrer le serveur**

Si le serveur tourne déjà:
```bash
# Arrêtez le serveur (Ctrl+C)
npm run dev
```

## Vérification

L'application devrait maintenant fonctionner complètement:

1. ✅ Page d'accueil accessible sur http://localhost:3000
2. ✅ Création de post avec tous les champs
3. ✅ Génération de posts via OpenAI
4. ✅ Affichage des résultats avec 3 variantes
5. ✅ Banque d'inspiration fonctionnelle

## Coûts Estimés

- **Génération de post** (3 variantes): ~$0.03-0.05
- **100 posts générés**: ~$3-5
- **Usage mensuel moyen**: $10-20

## Limites de Rate

OpenAI applique des limites:
- **Tier 1** (nouveau compte): 500 requêtes/jour
- **Tier 2** ($50+ dépensés): 5000 requêtes/jour

Pour cet usage, Tier 1 est largement suffisant!

## Support

En cas de problème:
1. Vérifiez que `.env.local` existe et contient la bonne clé
2. Vérifiez que vous avez des crédits OpenAI
3. Consultez les logs du serveur pour les erreurs
4. Vérifiez la console du navigateur (F12)

## Prochaines Étapes

Une fois configuré:
1. 📝 Créez votre premier post
2. 💾 Ajoutez des posts d'inspiration à votre banque
3. 🎯 Expérimentez avec différentes émotions et styles
4. 📊 Analysez les scores de persuasion
5. 🚀 Partagez vos meilleurs posts sur LinkedIn!
