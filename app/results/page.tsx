'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { NavBar } from '@/components/nav-bar';
import { 
  ArrowLeft, 
  Copy, 
  RefreshCw, 
  Save, 
  Download,
  Sparkles,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import { GenerationResult, GeneratedPost } from '@/lib/types';
import { saveToLocalStorage, getFromLocalStorage } from '@/lib/utils';

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // Load result from sessionStorage
    const storedResult = sessionStorage.getItem('generationResult');
    if (storedResult) {
      setResult(JSON.parse(storedResult));
    } else {
      // Redirect to create page if no result
      router.push('/create');
    }
  }, [router]);

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handleSave = () => {
    if (!result) return;
    
    // Get existing saved posts
    const savedPosts = getFromLocalStorage<GeneratedPost[]>('savedPosts') || [];
    
    // Add main post to saved posts
    const postToSave = {
      ...result.mainPost,
      savedAt: new Date().toISOString()
    };
    
    savedPosts.unshift(postToSave);
    saveToLocalStorage('savedPosts', savedPosts);
    
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleExport = () => {
    if (!result) return;

    const exportData = {
      mainPost: result.mainPost.content,
      variants: result.variants.map(v => ({
        variant: v.variant,
        content: v.content
      })),
      analysis: result.analysis,
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `linkedin-post-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleRegenerate = () => {
    router.push('/create');
  };

  if (!result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-300">Chargement...</p>
        </div>
      </div>
    );
  }

  const allPosts = [result.mainPost, ...result.variants];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <NavBar title="Résultats" backLink="/create" backLabel="Nouvelle génération" />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Analysis Summary */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-6 h-6" />
            <h2 className="text-2xl font-bold">Analyse du post</h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-sm text-blue-100 mb-1">Ton dominant</p>
              <p className="font-semibold">{result.analysis.dominantTone}</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-sm text-blue-100 mb-1">Émotion détectée</p>
              <p className="font-semibold">{result.analysis.detectedEmotion}</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-sm text-blue-100 mb-1">Type de hook</p>
              <p className="font-semibold">{result.analysis.hookType}</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-sm text-blue-100 mb-1">Score de persuasion</p>
              <p className="text-3xl font-bold">{result.analysis.averagePersuasionScore}<span className="text-xl">/100</span></p>
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 px-6 py-3 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors shadow-md"
          >
            {isSaved ? (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>Enregistré !</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>Enregistrer</span>
              </>
            )}
          </button>
          <button
            onClick={handleExport}
            className="flex items-center space-x-2 px-6 py-3 bg-purple-600 dark:bg-purple-500 text-white rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors shadow-md"
          >
            <Download className="w-5 h-5" />
            <span>Exporter (JSON)</span>
          </button>
          <button
            onClick={handleRegenerate}
            className="flex items-center space-x-2 px-6 py-3 bg-slate-700 dark:bg-slate-600 text-white rounded-lg hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors shadow-md"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Regénérer</span>
          </button>
        </div>

        {/* Generated Posts */}
        <div className="space-y-6">
          {allPosts.map((post, index) => (
            <section key={index} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm overflow-hidden">
              {/* Post Header */}
              <div className={`px-6 py-4 border-b ${
                index === 0 
                  ? 'bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 border-blue-200 dark:border-blue-700' 
                  : 'bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600'
              }`}>
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {index === 0 ? '⭐ Post Principal' : `Variante ${index}`}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      post.variant === 'émotionnelle' ? 'bg-pink-100 dark:bg-pink-500 text-pink-700 dark:text-pink-300' :
                      post.variant === 'rationnelle' ? 'bg-blue-100 dark:bg-blue-500 text-blue-700 dark:text-blue-300' :
                      'bg-orange-100 dark:bg-orange-500 text-orange-700 dark:text-orange-300'
                    }`}>
                      {post.variant}
                    </span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(post.content, index)}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm"
                  >
                    {copiedIndex === index ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Copié !</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copier</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Post Content */}
              <div className="p-6">
                <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4 mb-4">
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-2 font-semibold">Hook</p>
                  <p className="text-slate-800 dark:text-slate-100">{post.hook}</p>
                </div>
                
                <div className="prose max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-slate-800 dark:text-slate-100 leading-relaxed">
                    {post.content}
                  </pre>
                </div>

                {/* Post Metrics */}
                <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-200 dark:border-slate-600">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Ton</p>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">{post.dominantTone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Hook type</p>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">{post.hookType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Score</p>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                        <div 
                          className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full transition-all"
                          style={{ width: `${post.persuasionScore}%` }}
                        />
                      </div>
                      <span className="font-bold text-slate-800 dark:text-slate-100">{post.persuasionScore}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Tips Section */}
        <section className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
          <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-3">💡 Conseils avant publication</h3>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• Personnalise encore le post avec ta voix unique</li>
            <li>• Vérifie que le ton correspond à ton audience</li>
            <li>• Ajoute des hashtags pertinents (3-5 max)</li>
            <li>• Publie aux heures de forte activité (8h-10h ou 17h-19h)</li>
            <li>• Réponds rapidement aux premiers commentaires</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
