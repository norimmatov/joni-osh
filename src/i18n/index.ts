import en from './translations/en.json';
import ru from './translations/ru.json';
import uz from './translations/uz.json';

export const translations = { en, ru, uz };
export type Language = keyof typeof translations;
