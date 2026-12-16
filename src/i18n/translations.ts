import type { Language, Translations } from '../types';

export const translations: Record<Language, Translations> = {
  en: {
    title: 'Lifetime',
    subtitle: 'Visualize Your Life Journey',
    description: 'Each cell represents one week of your life. Filled cells show weeks lived.',
    birthDate: 'Birth Date',
    deathDate: 'Death Date',
    age: 'Age',
    year: 'Year',
    errors: {
      birthDateRequired: 'Birth date is required',
      birthDateFuture: 'Birth date cannot be in the future',
      deathDateBeforeBirth: 'Death date cannot be before birth date'
    },
    stats: {
      yearsLived: 'Years lived',
      yearsLeft: 'Years left',
      progressPercent: 'Life progress',
      weeksLived: 'Weeks lived',
      weeksLeft: 'Weeks left'
    },
    seasons: {
      winter: 'Winter',
      spring: 'Spring',
      summer: 'Summer',
      autumn: 'Autumn'
    },
    toolbar: {
      events: 'Events',
      export: 'Export',
      import: 'Import'
    },
    colorMode: {
      label: 'Color mode',
      system: 'system',
      dark: 'dark',
      light: 'light'
    },
    importResult: {
      success: 'Data imported successfully',
      failed: 'Import failed'
    },
    importErrors: {
      notJson: 'The file is not valid JSON',
      invalidFormat: 'The file format is not recognized',
      unsupportedVersion: 'This file version is not supported',
      missingBirthDate: 'The file has no birth date',
      invalidBirthDate: 'The birth date in the file is not valid'
    },
    events: {
      title: 'Life Events',
      list: 'Events',
      addNew: 'Add New',
      close: 'Close',
      empty: 'No events yet. Add your first event!',
      delete: 'Delete event',
      name: 'Title',
      type: 'Type',
      point: 'Point event',
      period: 'Period',
      date: 'Date',
      startDate: 'Start date',
      endDate: 'End date',
      color: 'Color',
      description: 'Description (optional)',
      save: 'Save',
      cancel: 'Cancel'
    },
    errorPage: {
      title: 'Something went wrong',
      description: 'An unexpected error occurred. Please try again.',
      retry: 'Try again'
    },
    a11y: {
      calendar: 'Life calendar',
      statistics: 'Life statistics',
      livedWeek: 'Lived week',
      futureWeek: 'Future week'
    }
  },
  ru: {
    title: 'Lifetime',
    subtitle: 'Визуализация пути жизни',
    description: 'Каждая ячейка представляет одну неделю вашей жизни. Заполненные ячейки показывают прожитые недели.',
    birthDate: 'Дата рождения',
    deathDate: 'Дата смерти',
    age: 'Возраст',
    year: 'Год',
    errors: {
      birthDateRequired: 'Дата рождения обязательна',
      birthDateFuture: 'Дата рождения не может быть в будущем',
      deathDateBeforeBirth: 'Дата смерти не может быть раньше даты рождения'
    },
    stats: {
      yearsLived: 'Прожито лет',
      yearsLeft: 'Осталось лет',
      progressPercent: 'Прогресс жизни',
      weeksLived: 'Прожито недель',
      weeksLeft: 'Осталось недель'
    },
    seasons: {
      winter: 'Зима',
      spring: 'Весна',
      summer: 'Лето',
      autumn: 'Осень'
    },
    toolbar: {
      events: 'События',
      export: 'Экспорт',
      import: 'Импорт'
    },
    colorMode: {
      label: 'Тема',
      system: 'как в системе',
      dark: 'темная',
      light: 'светлая'
    },
    importResult: {
      success: 'Данные импортированы',
      failed: 'Не удалось импортировать данные'
    },
    importErrors: {
      notJson: 'Файл не является корректным JSON',
      invalidFormat: 'Формат файла не распознан',
      unsupportedVersion: 'Эта версия файла не поддерживается',
      missingBirthDate: 'В файле нет даты рождения',
      invalidBirthDate: 'Дата рождения в файле указана неверно'
    },
    events: {
      title: 'События жизни',
      list: 'События',
      addNew: 'Добавить',
      close: 'Закрыть',
      empty: 'Событий пока нет. Добавьте первое!',
      delete: 'Удалить событие',
      name: 'Название',
      type: 'Тип',
      point: 'Одна дата',
      period: 'Период',
      date: 'Дата',
      startDate: 'Дата начала',
      endDate: 'Дата окончания',
      color: 'Цвет',
      description: 'Описание (необязательно)',
      save: 'Сохранить',
      cancel: 'Отмена'
    },
    errorPage: {
      title: 'Что-то пошло не так',
      description: 'Произошла непредвиденная ошибка. Попробуйте еще раз.',
      retry: 'Попробовать снова'
    },
    a11y: {
      calendar: 'Календарь жизни',
      statistics: 'Статистика жизни',
      livedWeek: 'Прожитая неделя',
      futureWeek: 'Будущая неделя'
    }
  }
};

/** Reads a language from untrusted input (the `?lang=` param); anything unsupported falls back to English. */
export function parseLanguage(raw: string | null | undefined): Language {
  return raw != null && Object.prototype.hasOwnProperty.call(translations, raw) ? (raw as Language) : 'en';
}
