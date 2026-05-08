import { DEMO_TEMPLATES } from '../data/templates';
import { Project, Template } from '../types';

const KEYWORD_MAP: Record<string, string[]> = {
  startup: ['startup', 'tech', 'software', 'app', 'next-gen', 'innovation'],
  portfolio: ['portfolio', 'work', 'creative', 'designer', 'artist', 'personal'],
  ecommerce: ['shop', 'store', 'sell', 'ecommerce', 'products', 'fashion', 'buy'],
  restaurant: ['food', 'restaurant', 'dining', 'kitchen', 'gastronomy', 'menu', 'eat'],
  saas: ['saas', 'cloud', 'service', 'platform', 'subscription', 'business tool'],
  agency: ['agency', 'studio', 'service', 'marketing', 'consulting'],
  dashboard: ['admin', 'panel', 'dashboard', 'analytics', 'data', 'metrics'],
  blog: ['blog', 'article', 'news', 'journal', 'writing', 'posts'],
  minimal: ['clean', 'minimal', 'simple', 'white', 'austere'],
  luxury: ['premium', 'luxury', 'expensive', 'gold', 'elegant', 'high-end'],
  dark: ['black', 'dark', 'night', 'futuristic', 'neon'],
  bio: ['linktree', 'bio', 'links', 'social', 'profile'],
};

export function analyzePrompt(prompt: string) {
  const words = prompt.toLowerCase().split(/\s+/);
  const foundKeywords: string[] = [];
  
  // Find matching categories or modes
  const scores: Record<string, number> = {};
  
  Object.entries(KEYWORD_MAP).forEach(([key, matches]) => {
    scores[key] = 0;
    matches.forEach(m => {
      if (words.includes(m)) {
        scores[key] += 1;
        foundKeywords.push(key);
      }
    });
  });

  // Pick best category
  let bestCategory = 'startup'; // default
  let maxScore = 0;
  
  // Categories that correspond to real template types
  const categories = ['startup', 'portfolio', 'ecommerce', 'restaurant', 'saas', 'agency', 'dashboard', 'blog', 'bio'];
  
  categories.forEach(cat => {
    if (scores[cat] > maxScore) {
      maxScore = scores[cat];
      bestCategory = cat;
    }
  });

  // If no specific category found, try to find a general theme
  const themes = {
    dark: words.includes('dark') || words.includes('black') || words.includes('futuristic'),
    luxury: words.includes('luxury') || words.includes('premium') || words.includes('gold'),
    minimal: words.includes('minimal') || words.includes('clean') || words.includes('white'),
  };

  return {
    category: bestCategory,
    themes,
    keywords: foundKeywords
  };
}

export function generateWebsiteFromPrompt(prompt: string): Project {
  const analysis = analyzePrompt(prompt);
  
  // Pick a template from the category
  let template = DEMO_TEMPLATES.find(t => t.category === analysis.category) || DEMO_TEMPLATES[0];
  
  // Simple customization logic - replacing placeholders
  let html = template.html;
  let css = template.css;
  let js = template.js;

  // Attempt to extract a "Title" from the prompt
  // e.g. "Create a restaurant site for Golden Dragon"
  let title = 'Lumix Project';
  const forMatches = prompt.match(/for\s+([^.]+)/i);
  const nameMatches = prompt.match(/called\s+([^.]+)/i);
  
  if (forMatches && forMatches[1]) title = forMatches[1].trim();
  else if (nameMatches && nameMatches[1]) title = nameMatches[1].trim();
  else {
    // Just use a keyword if found
    const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
    const keywords = analysis.keywords.filter(k => !['dark', 'luxury', 'minimal'].includes(k));
    if (keywords.length > 0) title = cap(keywords[0]) + ' Space';
  }

  // Basic search/replace for "LUMIX" or brand names in templates
  html = html.replace(/LUMIX|Maison|VOGUE|John Doe/g, title.toUpperCase());
  
  // Customize based on theme
  if (analysis.themes.luxury && !html.includes('gold') && !html.includes('#d4af37')) {
    // Add luxury feel if requested but not present
    html = html.replace(/bg-slate-950|bg-black/g, 'bg-[#0a0a0a]');
    html = html.replace(/text-white/g, 'text-[#d4af37]');
  }

  if (analysis.themes.dark && (analysis.category === 'portfolio' || analysis.category === 'ecommerce')) {
      // Invert if it was a light template
      html = html.replace(/bg-white|bg-\[#fafafa\]/g, 'bg-slate-950');
      html = html.replace(/text-zinc-900|text-zinc-500|text-black/g, 'text-slate-400');
      html = html.replace(/text-zinc-900/g, 'text-white');
      html = html.replace(/border-zinc-200/g, 'border-slate-800');
  }

  return {
    id: Math.random().toString(36).substring(7),
    name: title,
    templateId: template.id,
    html,
    css,
    js,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    prompt
  };
}
