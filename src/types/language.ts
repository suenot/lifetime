export type Language = 'en' | 'ru';

export interface Translations {
  title: string;
  subtitle: string;
  description: string;
  birthDate: string;
  deathDate: string;
  age: string;
  year: string;
  errors: {
    birthDateRequired: string;
    birthDateFuture: string;
    deathDateBeforeBirth: string;
  };
  stats: {
    yearsLived: string;
    yearsLeft: string;
    progressPercent: string;
    weeksLived: string;
    weeksLeft: string;
  };
  seasons: {
    winter: string;
    spring: string;
    summer: string;
    autumn: string;
  };
}
