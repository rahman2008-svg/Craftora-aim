export interface Template {
  id: string;
  name: string;
  category: string;
  keywords: string[];
  html: string;
  css: string;
  js: string;
  description: string;
  previewImage?: string;
}

export interface Project {
  id: string;
  name: string;
  templateId: string;
  html: string;
  css: string;
  js: string;
  createdAt: number;
  updatedAt: number;
  prompt?: string;
  screenshots?: string[];
}
