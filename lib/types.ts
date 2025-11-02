export type Emotion = 
  | 'curiosité' 
  | 'fierté' 
  | 'gratitude' 
  | 'doute' 
  | 'inspiration' 
  | 'ambition' 
  | 'vulnérabilité';

export type Audience = 
  | 'recruteurs' 
  | 'pairs' 
  | 'communauté' 
  | 'entreprises-suisses' 
  | 'général';

export type Funnel = 'TOFU' | 'MOFU' | 'BOFU';

export type Objective = 
  | 'visibilité' 
  | 'crédibilité' 
  | 'opportunité';

export type Tonality = 
  | 'rationnelle' 
  | 'émotionnelle' 
  | 'impactante';

export type PostStyle = 
  | 'storytelling' 
  | 'témoignage' 
  | 'mini-étude' 
  | 'conseil' 
  | 'vision' 
  | 'appel-échange';

export interface InspirationPost {
  id: string;
  url?: string;
  text: string;
  tags: string[];
  author?: string;
  theme?: string;
  tone?: string;
  funnel?: Funnel;
  emotion?: Emotion;
  createdAt: Date;
}

export interface PostCreationData {
  // Inspiration
  inspirationPosts: InspirationPost[];
  
  // Cadrage émotionnel et contextuel
  mainEmotion: Emotion;
  centralIdea: string;
  targetAudience: Audience;
  funnel: Funnel;
  objective: Objective;
  personalContext?: string;
  
  // Paramètres avancés
  emotionalEnergy: number; // 1-10
  tonality: Tonality;
  postStyle: PostStyle;
}

export interface GeneratedPost {
  content: string;
  variant: 'émotionnelle' | 'rationnelle' | 'impact';
  hook: string;
  dominantTone: string;
  detectedEmotion: string;
  hookType: string;
  persuasionScore: number;
}

export interface GenerationResult {
  mainPost: GeneratedPost;
  variants: GeneratedPost[];
  analysis: {
    dominantTone: string;
    detectedEmotion: string;
    hookType: string;
    averagePersuasionScore: number;
  };
}
