'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { NavBar } from '@/components/nav-bar';
import { 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Sparkles, 
  Heart,
  Lightbulb,
  Users,
  Target as TargetIcon,
  Zap,
  BookMarked
} from 'lucide-react';
import { 
  Emotion, 
  Audience, 
  Funnel, 
  Objective, 
  Tonality, 
  PostStyle,
  InspirationPost,
  PostCreationData
} from '@/lib/types';
import { generateId, emotionEmojis } from '@/lib/utils';

export default function CreatePost() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Inspiration posts
  const [inspirationPosts, setInspirationPosts] = useState<InspirationPost[]>([]);
  const [currentPostUrl, setCurrentPostUrl] = useState('');
  const [currentPostText, setCurrentPostText] = useState('');

  // Cadrage émotionnel et contextuel
  const [mainEmotion, setMainEmotion] = useState<Emotion>('curiosité');
  const [centralIdea, setCentralIdea] = useState('');
  const [targetAudience, setTargetAudience] = useState<Audience>('général');
  const [funnel, setFunnel] = useState<Funnel>('TOFU');
  const [objective, setObjective] = useState<Objective>('visibilité');
  const [personalContext, setPersonalContext] = useState('');

  // Paramètres avancés
  const [emotionalEnergy, setEmotionalEnergy] = useState(5);
  const [tonality, setTonality] = useState<Tonality>('émotionnelle');
  const [postStyle, setPostStyle] = useState<PostStyle>('storytelling');

  const addInspirationPost = () => {
    if (currentPostText.trim()) {
      const newPost: InspirationPost = {
        id: generateId(),
        url: currentPostUrl || undefined,
        text: currentPostText,
        tags: [],
        createdAt: new Date()
      };
      setInspirationPosts([...inspirationPosts, newPost]);
      setCurrentPostUrl('');
      setCurrentPostText('');
    }
  };

  const removeInspirationPost = (id: string) => {
    setInspirationPosts(inspirationPosts.filter(post => post.id !== id));
  };

  const handleGenerate = async () => {
    if (!centralIdea.trim()) {
      alert('Veuillez saisir l\'idée centrale de votre post');
      return;
    }

    setIsGenerating(true);

    const data: PostCreationData = {
      inspirationPosts,
      mainEmotion,
      centralIdea,
      targetAudience,
      funnel,
      objective,
      personalContext: personalContext || undefined,
      emotionalEnergy,
      tonality,
      postStyle
    };

    try {
      const response = await fetch('/api/generate-post', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to generate post');
      }

      const result = await response.json();
      
      // Navigate to results page with data
      sessionStorage.setItem('generationResult', JSON.stringify(result));
      router.push('/results');
    } catch (error) {
      console.error('Error generating post:', error);
      alert('Erreur lors de la génération. Veuillez réessayer.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <NavBar title="Création de Post" backLink="/" />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* A. Zone d'inspiration */}
        <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6 space-y-4">
          <div className="flex items-center space-x-2">
            <BookMarked className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Zone d'inspiration</h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300">Ajoutez des posts LinkedIn qui vous inspirent (optionnel)</p>

          <div className="space-y-3">
            <input
              type="url"
              placeholder="URL du post LinkedIn (optionnel)"
              value={currentPostUrl}
              onChange={(e) => setCurrentPostUrl(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            />
            <textarea
              placeholder="Collez le texte du post ici..."
              value={currentPostText}
              onChange={(e) => setCurrentPostText(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            />
            <button
              onClick={addInspirationPost}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter un post</span>
            </button>
          </div>

          {/* Liste des posts d'inspiration */}
          {inspirationPosts.length > 0 && (
            <div className="space-y-2 mt-4">
              <h3 className="font-semibold text-slate-700 dark:text-slate-200">Posts ajoutés ({inspirationPosts.length})</h3>
              {inspirationPosts.map((post) => (
                <div key={post.id} className="flex items-start space-x-3 p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm text-slate-700 dark:text-slate-200 line-clamp-2">{post.text}</p>
                    {post.url && (
                      <a href={post.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
                        {post.url}
                      </a>
                    )}
                  </div>
                  <button
                    onClick={() => removeInspirationPost(post.id)}
                    className="p-1 text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* B. Cadrage émotionnel et contextuel */}
        <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6 space-y-6">
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-red-600 dark:text-red-400" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Cadrage émotionnel et contextuel</h2>
          </div>

          {/* Émotion principale */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <span>🎭</span>
              <span>Émotion principale</span>
            </label>
            <select
              value={mainEmotion}
              onChange={(e) => setMainEmotion(e.target.value as Emotion)}
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            >
              <option value="curiosité">{emotionEmojis['curiosité']} Curiosité</option>
              <option value="fierté">{emotionEmojis['fierté']} Fierté</option>
              <option value="gratitude">{emotionEmojis['gratitude']} Gratitude</option>
              <option value="doute">{emotionEmojis['doute']} Doute</option>
              <option value="inspiration">{emotionEmojis['inspiration']} Inspiration</option>
              <option value="ambition">{emotionEmojis['ambition']} Ambition</option>
              <option value="vulnérabilité">{emotionEmojis['vulnérabilité']} Vulnérabilité</option>
            </select>
          </div>

          {/* Idée centrale */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <Lightbulb className="w-4 h-4" />
              <span>Idée centrale du post *</span>
            </label>
            <input
              type="text"
              placeholder="Ex: Pourquoi la data rend les projets plus humains"
              value={centralIdea}
              onChange={(e) => setCentralIdea(e.target.value)}
              required
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          {/* Audience cible */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <Users className="w-4 h-4" />
              <span>Audience cible</span>
            </label>
            <select
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value as Audience)}
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            >
              <option value="recruteurs">Recruteurs</option>
              <option value="pairs">Pairs / Collègues</option>
              <option value="communauté">Communauté professionnelle</option>
              <option value="entreprises-suisses">Entreprises suisses</option>
              <option value="général">Général</option>
            </select>
          </div>

          {/* Funnel */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <TargetIcon className="w-4 h-4" />
              <span>Position dans le funnel</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['TOFU', 'MOFU', 'BOFU'] as Funnel[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFunnel(f)}
                  className={`px-4 py-3 rounded-lg border-2 transition-all ${
                    funnel === f
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold'
                      : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              TOFU = Sensibilisation • MOFU = Considération • BOFU = Décision
            </p>
          </div>

          {/* Objectif */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <Zap className="w-4 h-4" />
              <span>Objectif implicite</span>
            </label>
            <select
              value={objective}
              onChange={(e) => setObjective(e.target.value as Objective)}
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            >
              <option value="visibilité">Gagner en visibilité</option>
              <option value="crédibilité">Renforcer la crédibilité</option>
              <option value="opportunité">Créer une opportunité</option>
            </select>
          </div>

          {/* Contexte personnel */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <span>❤️</span>
              <span>Contexte ou anecdote personnelle (optionnel)</span>
            </label>
            <textarea
              placeholder="Partagez une petite histoire ou le déclencheur de votre post..."
              value={personalContext}
              onChange={(e) => setPersonalContext(e.target.value)}
              rows={3}
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            />
          </div>
        </section>

        {/* C. Paramètres avancés */}
        <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Paramètres avancés</h2>

          {/* Niveau d'énergie émotionnelle */}
          <div className="space-y-2">
            <label className="flex justify-between items-center text-sm font-semibold text-slate-700 dark:text-slate-200">
              <span>⚡ Niveau d'énergie émotionnelle</span>
              <span className="text-blue-600 dark:text-blue-400">{emotionalEnergy}/10</span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={emotionalEnergy}
              onChange={(e) => setEmotionalEnergy(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Subtile</span>
              <span>Intense</span>
            </div>
          </div>

          {/* Tonalité */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Tonalité souhaitée</label>
            <div className="grid grid-cols-3 gap-3">
              {(['rationnelle', 'émotionnelle', 'impactante'] as Tonality[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTonality(t)}
                  className={`px-4 py-3 rounded-lg border-2 transition-all capitalize ${
                    tonality === t
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold'
                      : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {t === 'rationnelle' && '🧠'} 
                  {t === 'émotionnelle' && '💬'} 
                  {t === 'impactante' && '⚡'} {t}
                </button>
              ))}
            </div>
          </div>

          {/* Style du post */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Style du post</label>
            <select
              value={postStyle}
              onChange={(e) => setPostStyle(e.target.value as PostStyle)}
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white capitalize"
            >
              <option value="storytelling">Storytelling</option>
              <option value="témoignage">Témoignage</option>
              <option value="mini-étude">Mini-étude</option>
              <option value="conseil">Conseil</option>
              <option value="vision">Vision</option>
              <option value="appel-échange">Appel à échange</option>
            </select>
          </div>
        </section>

        {/* Generate Button */}
        <div className="flex justify-center pb-8">
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !centralIdea.trim()}
              className="group px-12 py-4 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-blue-800 dark:hover:from-blue-600 dark:hover:to-blue-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-3"
            >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Génération en cours...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Générer mon post</span>
              </>
            )}
          </button>
        </div>
      </main>
    </div>
  );
}
