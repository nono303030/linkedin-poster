'use client';

import { useState, useEffect } from 'react';
import { NavBar } from '@/components/nav-bar';
import { 
  ArrowLeft, 
  Plus, 
  Search,
  Trash2,
  ExternalLink,
  Filter,
  BookMarked,
  Sparkles
} from 'lucide-react';
import { InspirationPost, Funnel, Emotion } from '@/lib/types';
import { saveToLocalStorage, getFromLocalStorage, generateId, emotionEmojis } from '@/lib/utils';

export default function BankPage() {
  const [inspirationPosts, setInspirationPosts] = useState<InspirationPost[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterFunnel, setFilterFunnel] = useState<Funnel | 'all'>('all');
  const [filterEmotion, setFilterEmotion] = useState<Emotion | 'all'>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Form states
  const [newPostUrl, setNewPostUrl] = useState('');
  const [newPostText, setNewPostText] = useState('');
  const [newPostAuthor, setNewPostAuthor] = useState('');
  const [newPostTheme, setNewPostTheme] = useState('');
  const [newPostTone, setNewPostTone] = useState('');
  const [newPostFunnel, setNewPostFunnel] = useState<Funnel>('TOFU');
  const [newPostEmotion, setNewPostEmotion] = useState<Emotion>('curiosité');
  const [newPostTags, setNewPostTags] = useState('');

  useEffect(() => {
    // Load saved posts from localStorage
    const saved = getFromLocalStorage<InspirationPost[]>('inspirationBank') || [];
    setInspirationPosts(saved);
  }, []);

  const savePosts = (posts: InspirationPost[]) => {
    setInspirationPosts(posts);
    saveToLocalStorage('inspirationBank', posts);
  };

  const addPost = () => {
    if (!newPostText.trim()) {
      alert('Le texte du post est requis');
      return;
    }

    const newPost: InspirationPost = {
      id: generateId(),
      url: newPostUrl || undefined,
      text: newPostText,
      author: newPostAuthor || undefined,
      theme: newPostTheme || undefined,
      tone: newPostTone || undefined,
      funnel: newPostFunnel,
      emotion: newPostEmotion,
      tags: newPostTags.split(',').map(t => t.trim()).filter(t => t),
      createdAt: new Date()
    };

    savePosts([newPost, ...inspirationPosts]);
    
    // Reset form
    setNewPostUrl('');
    setNewPostText('');
    setNewPostAuthor('');
    setNewPostTheme('');
    setNewPostTone('');
    setNewPostTags('');
    setShowAddForm(false);
  };

  const deletePost = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce post ?')) {
      savePosts(inspirationPosts.filter(post => post.id !== id));
    }
  };

  // Filter posts
  const filteredPosts = inspirationPosts.filter(post => {
    const matchesSearch = post.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.author?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.theme?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFunnel = filterFunnel === 'all' || post.funnel === filterFunnel;
    const matchesEmotion = filterEmotion === 'all' || post.emotion === filterEmotion;
    
    return matchesSearch && matchesFunnel && matchesEmotion;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <NavBar title="Banque d'Inspiration" backLink="/" backLabel="Accueil" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Header with stats */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Mes posts d'inspiration</h1>
              <p className="text-slate-600 dark:text-slate-300">{inspirationPosts.length} posts sauvegardés</p>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center space-x-2 px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-md"
            >
              <Plus className="w-5 h-5" />
              <span>Ajouter un post</span>
            </button>
          </div>
        </div>

        {/* Add Post Form */}
        {showAddForm && (
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Nouveau post d'inspiration</h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="url"
                placeholder="URL du post LinkedIn (optionnel)"
                value={newPostUrl}
                onChange={(e) => setNewPostUrl(e.target.value)}
                className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              />
              <input
                type="text"
                placeholder="Auteur"
                value={newPostAuthor}
                onChange={(e) => setNewPostAuthor(e.target.value)}
                className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <textarea
              placeholder="Texte du post *"
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
              rows={4}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Thème (ex: Data, IA)"
                value={newPostTheme}
                onChange={(e) => setNewPostTheme(e.target.value)}
                className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              />
              <input
                type="text"
                placeholder="Ton (ex: Inspirant)"
                value={newPostTone}
                onChange={(e) => setNewPostTone(e.target.value)}
                className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              />
              <input
                type="text"
                placeholder="Tags (séparés par virgules)"
                value={newPostTags}
                onChange={(e) => setNewPostTags(e.target.value)}
                className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Funnel</label>
                <select
                  value={newPostFunnel}
                  onChange={(e) => setNewPostFunnel(e.target.value as Funnel)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="TOFU">TOFU</option>
                  <option value="MOFU">MOFU</option>
                  <option value="BOFU">BOFU</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Émotion</label>
                <select
                  value={newPostEmotion}
                  onChange={(e) => setNewPostEmotion(e.target.value as Emotion)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
            </div>

            <div className="flex space-x-3">
              <button
                onClick={addPost}
                className="px-6 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
              >
                Ajouter
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="px-6 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
              >
                Annuler
              </button>
            </div>
          </div>
        )}

        {/* Search and Filters */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6 space-y-4">
          <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-200 mb-3">
            <Filter className="w-5 h-5" />
            <h3 className="font-semibold">Recherche et filtres</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <select
              value={filterFunnel}
              onChange={(e) => setFilterFunnel(e.target.value as Funnel | 'all')}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Tous les funnels</option>
              <option value="TOFU">TOFU</option>
              <option value="MOFU">MOFU</option>
              <option value="BOFU">BOFU</option>
            </select>

            <select
              value={filterEmotion}
              onChange={(e) => setFilterEmotion(e.target.value as Emotion | 'all')}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Toutes les émotions</option>
              <option value="curiosité">Curiosité</option>
              <option value="fierté">Fierté</option>
              <option value="gratitude">Gratitude</option>
              <option value="doute">Doute</option>
              <option value="inspiration">Inspiration</option>
              <option value="ambition">Ambition</option>
              <option value="vulnérabilité">Vulnérabilité</option>
            </select>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-400">
            {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''} trouvé{filteredPosts.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-12 text-center">
            <BookMarked className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              {inspirationPosts.length === 0 ? 'Aucun post sauvegardé' : 'Aucun résultat'}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              {inspirationPosts.length === 0 
                ? 'Commencez à ajouter des posts LinkedIn qui vous inspirent'
                : 'Essayez de modifier vos critères de recherche'}
            </p>
            {inspirationPosts.length === 0 && (
              <button
                onClick={() => setShowAddForm(true)}
                className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
              >
                Ajouter votre premier post
              </button>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredPosts.map((post) => (
              <div key={post.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                {/* Header */}
                <div className="bg-slate-50 dark:bg-slate-700 px-6 py-4 border-b border-slate-200 dark:border-slate-600 flex justify-between items-start">
                  <div className="space-y-1">
                    {post.author && (
                      <p className="font-semibold text-slate-900 dark:text-white">{post.author}</p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {post.funnel && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-semibold">
                          {post.funnel}
                        </span>
                      )}
                      {post.emotion && (
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full font-semibold">
                          {emotionEmojis[post.emotion]} {post.emotion}
                        </span>
                      )}
                      {post.theme && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold">
                          {post.theme}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="p-2 text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-slate-700 dark:text-slate-200 line-clamp-4 mb-4">{post.text}</p>
                  
                  {post.tone && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      <span className="font-semibold">Ton:</span> {post.tone}
                    </p>
                  )}

                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {post.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {post.url && (
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm"
                    >
                      <span>Voir le post</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
