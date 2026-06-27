export type ActName = 
  | "Act 1: Discipline & Conflict" 
  | "Act 2: Trap & Suspension" 
  | "Act 3: Break & Remembrance" 
  | "Backstory: The Betrayal" 
  | "Family Arc: Grounded Truth" 
  | "Act 4: Rise & Rebuilding" 
  | "Climax: Face the Mirror" 
  | "Ending: Self-Respect & Walking Away";

export interface SceneElement {
  id: string;
  type: "dialogue" | "action" | "parenthetical";
  character?: string;
  text: string;
}

export interface ScreenplayScene {
  id: string;
  sceneNumber: number;
  act: ActName;
  slugline: string;
  actionIntro: string;
  elements: SceneElement[];
  writerNotes: string;
  pageNumber: number;
  isCustom?: boolean;
}

export interface CharacterTrait {
  name: string;
  value: number; // 0 to 100
}

export interface CharacterProfile {
  id: string;
  name: string;
  fullName: string;
  role: string;
  actorVibe: string;
  description: string;
  traits: CharacterTrait[];
  motivation: string;
  accentColor: string;
  avatarIcon: string;
}

export interface AmbientTrack {
  id: string;
  name: string;
  emoji: string;
  description: string;
  synthType: "drone" | "rain" | "piano" | "cheers";
}
