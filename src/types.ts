export interface Hadith {
  id: string;
  text: string;
  translation: string;
  source: string;
  chapter: string;
  grade: string;
  gradeBy: string;
  explanation?: string;
  tags: string[];
}

export type Theme = "light" | "dark";
