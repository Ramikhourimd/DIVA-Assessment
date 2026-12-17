export type Lang = 'he' | 'en' | 'ar';

export interface CriterionContent {
  question: string;
  adultExamples: string[];
  childExamples: string[];
}

export interface Criterion {
  id: string;
  translations: Record<Lang, CriterionContent>;
}

export interface CriterionAnswer {
  adultChecked: Set<number>;
  childChecked: Set<number>;
}

export interface AssessmentState {
  [key: string]: CriterionAnswer;
}