import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function saveToLocalStorage(key: string, data: any): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(data));
  }
}

export function getFromLocalStorage<T>(key: string): T | null {
  if (typeof window !== 'undefined') {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  }
  return null;
}

export function calculatePersuasionScore(
  hookStrength: number,
  emotionalCoherence: number,
  messageClarity: number,
  linkedinReadability: number
): number {
  return Math.round(
    (hookStrength * 0.3 + 
     emotionalCoherence * 0.25 + 
     messageClarity * 0.25 + 
     linkedinReadability * 0.2) * 100
  ) / 100;
}

export const emotionEmojis: Record<string, string> = {
  'curiosité': '🤔',
  'fierté': '🏆',
  'gratitude': '🙏',
  'doute': '💭',
  'inspiration': '✨',
  'ambition': '🚀',
  'vulnérabilité': '💙'
};

export const funnelDescriptions: Record<string, string> = {
  'TOFU': 'Top of Funnel - Sensibilisation',
  'MOFU': 'Middle of Funnel - Considération',
  'BOFU': 'Bottom of Funnel - Décision'
};
