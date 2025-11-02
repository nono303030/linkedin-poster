import { NextRequest, NextResponse } from 'next/server';
import { PostCreationData, GeneratedPost, GenerationResult } from '@/lib/types';
import { calculatePersuasionScore } from '@/lib/utils';

// OpenAI API configuration
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

async function callOpenAI(messages: OpenAIMessage[]): Promise<string> {
  if (!OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not configured');
  }

  const response = await fetch(OPENAI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4-turbo-preview',
      messages,
      temperature: 0.8,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenAI API error: ${error}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || '';
}

function buildSystemPrompt(data: PostCreationData): string {
  return `Tu es un expert en copywriting LinkedIn et en personal branding. Tu vas aider à créer des posts LinkedIn authentiques, impactants et alignés sur les objectifs professionnels de l'utilisateur.

## Contexte utilisateur
- **Positionnement**: Digital, Data, IA, Management de projet
- **Émotion principale**: ${data.mainEmotion}
- **Idée centrale**: ${data.centralIdea}
- **Audience cible**: ${data.targetAudience}
- **Position funnel**: ${data.funnel} (${data.funnel === 'TOFU' ? 'Sensibilisation' : data.funnel === 'MOFU' ? 'Considération' : 'Décision'})
- **Objectif**: ${data.objective}
- **Tonalité**: ${data.tonality}
- **Style**: ${data.postStyle}
- **Énergie émotionnelle**: ${data.emotionalEnergy}/10
${data.personalContext ? `- **Contexte personnel**: ${data.personalContext}` : ''}

${data.inspirationPosts.length > 0 ? `## Posts d'inspiration fournis

${data.inspirationPosts.map((post, i) => `### Post ${i + 1}:\n${post.text}\n`).join('\n')}

**Instructions d'analyse détaillée:**

Tu dois analyser minutieusement ces posts d'inspiration et extraire les éléments stylistiques suivants:

1. **STYLE DE HOOK:**
   - Type: Question provocante? Statistique choc? Déclaration forte? Storytelling personnel? Contraste?
   - Longueur: Court (1 ligne) ou développé (2-3 lignes)?
   - Ton: Direct, mystérieux, vulnérable, confiant?

2. **STRUCTURE NARRATIVE:**
   - Pattern utilisé: Problème→Solution, Avant→Après, Liste numérotée, Storytelling chronologique, Question→Réponse?
   - Progression: Linéaire ou avec rebondissements?
   - Conclusion: CTA direct, question ouverte, réflexion, promesse?

3. **RYTHME ET RESPIRATION:**
   - Longueur des paragraphes (1 ligne, 2-3 lignes, paragraphes longs?)
   - Utilisation des sauts de ligne (espacement serré ou aéré?)
   - Variation: Phrases courtes et percutantes vs phrases longues et fluides
   - Utilisation de listes à puces ou numérotées

4. **USAGE DES ÉMOJIS:**
   - Fréquence: Combien par post? (0-2, 3-5, 6+?)
   - Placement: Début, milieu, fin, puces?
   - Type: Professionnels (📊💼), émotionnels (❤️😊), pointeurs (👉👇), ou mixte?

5. **TON ET VOIX:**
   - Niveau de formalité: Formel, semi-formel, casual/friendly?
   - Personne: "Je", "Tu/Vous", "On", "Nous"?
   - Vulnérabilité: Partage d'échecs/doutes ou présentation experte?
   - Énergie: Calme et posé, dynamique, passionné, réfléchi?

6. **ÉLÉMENTS LINGUISTIQUES:**
   - Vocabulaire: Technique, simple, métaphorique?
   - Figures de style: Répétitions, questions rhétoriques, listes?
   - Temps verbaux dominants: Présent, passé, futur?
   - Connecteurs logiques: "Mais", "Puis", "Voici", "Pourquoi"?

7. **CALL-TO-ACTION:**
   - Type: Question au lecteur, invitation au commentaire, promesse de suite, réflexion ouverte?
   - Explicite ou implicite?

**SYNTHÈSE REQUISE:**
Identifie le ou les patterns DOMINANTS qui se répètent dans ces posts. Ce sont ces éléments que tu dois absolument reproduire dans le post généré.

**APPLICATION:**
Le post que tu vas créer DOIT reprendre ces éléments stylistiques identifiés, tout en respectant les paramètres définis (émotion, audience, funnel, etc.). L'objectif est que le post généré "sonne" comme s'il provenait de la même personne qui a écrit les posts d'inspiration.` : ''}

## Structure du post à créer
1. **Hook émotionnel** - Capte l'attention immédiatement
2. **Déclic ou tension** - Crée une intrigue ou un problème
3. **Insight / Apprentissage** - Apporte de la valeur
4. **Résonance métier** - Lie au contexte professionnel
5. **Conclusion + Question/Ouverture** - Encourage l'engagement

## Consignes importantes
- Reste authentique et crédible
- Adapte le langage au funnel (${data.funnel})
- Utilise des paragraphes courts pour la lisibilité LinkedIn
- Inclus des émojis pertinents mais sans excès (2-4 max)
- Pour TOFU: focus sur l'éducation et l'inspiration
- Pour MOFU: démontre l'expertise et la méthodologie
- Pour BOFU: montre des résultats concrets et crée de la confiance
- Longueur cible: 150-250 mots (LinkedIn optimal)

Génère un post LinkedIn complet et prêt à publier.`;
}

function parseGeneratedPost(content: string, variant: 'émotionnelle' | 'rationnelle' | 'impact'): GeneratedPost {
  // Extract hook (first line or paragraph)
  const lines = content.trim().split('\n').filter(l => l.trim());
  const hook = lines[0] || '';
  
  // Simple analysis (could be enhanced with AI)
  const dominantTone = variant === 'émotionnelle' ? 'Émotionnel et inspirant' : 
                       variant === 'rationnelle' ? 'Analytique et structuré' :
                       'Direct et percutant';
  
  const detectedEmotion = variant === 'émotionnelle' ? 'Forte résonance émotionnelle' :
                         variant === 'rationnelle' ? 'Ton réfléchi et posé' :
                         'Énergie et dynamisme';
  
  const hookType = hook.includes('?') ? 'Question provocante' :
                   hook.match(/[0-9]/) ? 'Statistique ou chiffre' :
                   hook.length < 60 ? 'Déclaration forte' :
                   'Storytelling';
  
  // Calculate persuasion score
  const hookStrength = hook.length > 0 && hook.length < 100 ? 0.85 : 0.7;
  const emotionalCoherence = 0.8;
  const messageClarity = content.length > 100 && content.length < 2000 ? 0.9 : 0.75;
  const linkedinReadability = content.split('\n').length > 3 ? 0.85 : 0.7;
  
  const persuasionScore = calculatePersuasionScore(
    hookStrength,
    emotionalCoherence,
    messageClarity,
    linkedinReadability
  );

  return {
    content,
    variant,
    hook,
    dominantTone,
    detectedEmotion,
    hookType,
    persuasionScore: Math.round(persuasionScore * 100)
  };
}

export async function POST(request: NextRequest) {
  try {
    const data: PostCreationData = await request.json();

    // Validate required fields
    if (!data.centralIdea || !data.mainEmotion) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Build system prompt
    const systemPrompt = buildSystemPrompt(data);

    // Generate three variants
    const variants: GeneratedPost[] = [];
    
    // Variant 1: Émotionnelle
    const emotionalPrompt: OpenAIMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: 'Génère une version ÉMOTIONNELLE du post qui touche le cœur et crée de la connexion humaine. Utilise du storytelling et des anecdotes personnelles.' }
    ];
    const emotionalContent = await callOpenAI(emotionalPrompt);
    variants.push(parseGeneratedPost(emotionalContent, 'émotionnelle'));

    // Variant 2: Rationnelle
    const rationalPrompt: OpenAIMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: 'Génère une version RATIONNELLE du post qui utilise des arguments logiques, des données et une structure claire. Approche analytique et méthodique.' }
    ];
    const rationalContent = await callOpenAI(rationalPrompt);
    variants.push(parseGeneratedPost(rationalContent, 'rationnelle'));

    // Variant 3: Impact
    const impactPrompt: OpenAIMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: 'Génère une version IMPACTANTE du post qui est directe, énergique et actionnable. Phrases courtes, call-to-action clairs, maximum de punch.' }
    ];
    const impactContent = await callOpenAI(impactPrompt);
    variants.push(parseGeneratedPost(impactContent, 'impact'));

    // Determine main post based on tonality preference
    let mainPostIndex = 0;
    if (data.tonality === 'rationnelle') mainPostIndex = 1;
    else if (data.tonality === 'impactante') mainPostIndex = 2;

    const mainPost = variants[mainPostIndex];
    const otherVariants = variants.filter((_, i) => i !== mainPostIndex);

    // Calculate average persuasion score
    const averageScore = Math.round(
      variants.reduce((sum, v) => sum + v.persuasionScore, 0) / variants.length
    );

    const result: GenerationResult = {
      mainPost,
      variants: otherVariants,
      analysis: {
        dominantTone: mainPost.dominantTone,
        detectedEmotion: mainPost.detectedEmotion,
        hookType: mainPost.hookType,
        averagePersuasionScore: averageScore
      }
    };

    return NextResponse.json(result);

  } catch (error: any) {
    console.error('Error generating post:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate post' },
      { status: 500 }
    );
  }
}
