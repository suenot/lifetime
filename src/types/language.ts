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
  toolbar: {
    events: string;
    export: string;
    import: string;
  };
  colorMode: {
    label: string;
    system: string;
    dark: string;
    light: string;
  };
  importResult: {
    success: string;
    failed: string;
  };
  importErrors: {
    notJson: string;
    invalidFormat: string;
    unsupportedVersion: string;
    missingBirthDate: string;
    invalidBirthDate: string;
  };
  events: {
    title: string;
    list: string;
    addNew: string;
    close: string;
    empty: string;
    delete: string;
    name: string;
    type: string;
    point: string;
    period: string;
    date: string;
    startDate: string;
    endDate: string;
    color: string;
    description: string;
    save: string;
    cancel: string;
  };
  errorPage: {
    title: string;
    description: string;
    retry: string;
  };
  a11y: {
    calendar: string;
    statistics: string;
    livedWeek: string;
    futureWeek: string;
  };
}
