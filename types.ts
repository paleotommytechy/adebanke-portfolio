import type { ReactNode } from 'react';

export enum SkillCategory {
  AI_ML = 'AI / Machine Learning',
  WebDev = 'Web Development',
  Languages = 'Programming Languages',
  Tools = 'Tools & Platforms',
}

export interface Skill {
  name: string;
  // FIX: Replaced JSX.Element with ReactNode and added the corresponding import 
  // to resolve the "Cannot find namespace 'JSX'" error in this .ts file.
  icon: ReactNode;
}

export interface SkillGroup {
  category: SkillCategory;
  skills: Skill[];
}

export interface Project {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
}
