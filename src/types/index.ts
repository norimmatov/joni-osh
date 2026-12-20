export type Language = 'en' | 'ru' | 'uz';

export interface Branch {
  id: number;
  nameKey: string;
  tel: string;
  telegram: string;
  mapLink: string;
}

export interface Review {
  id: number;
  nameKey: string;
  textKey: string;
  rating: number;
}

export interface ComboItem {
  textKey: string;
  valueKey: string;
}
