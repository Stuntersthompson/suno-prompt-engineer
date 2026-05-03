/**
 * Type definitions for Suno V5.5 Master Playbook app
 */

export interface GenreStack {
  id: string;
  title: string;
  subtitle: string;
  vibe: string;
  prompt: string;
  tags: string[];
}

export interface TextureLockTag {
  tag: string;
  description: string;
  usage: string;
}

export interface EnergyTag {
  tag: string;
  description: string;
  usage: string;
}

export interface ProsodyMechanic {
  symbol: string;
  description: string;
  example: string;
  effect: string;
}

export interface ExpertPerspective {
  title: string;
  description: string;
  keyPoints: string[];
}

export interface PlaybookSection {
  title: string;
  content: string;
}

export interface GhostVocalStep {
  step: number;
  title: string;
  description: string;
  tags: string[];
}

export interface ExclusionExample {
  problem: string;
  solution: string;
}

export interface SavedPrompt {
  id: string;
  prompt: string;
  genre: string;
  createdAt: number;
  tags?: string[];
}

export interface PromptBuilderState {
  primaryGenre: string;
  subGenre: string;
  bpm: number;
  coreInstrument: string;
  vocalTexture: string;
  productionStyle: string;
  textureLockTags: string[];
  ghostVocalDefense: boolean;
  exclusions: string[];
}
