import { useEffect, useState } from 'react';
import type { Lang } from '../context/languageContext';

export type LocalizedText = Record<Lang, string>;

export interface ServicesPageTab {
  key: string;
  type: 'list' | 'qa' | 'text';
  name: LocalizedText;
  list: LocalizedText[];
  qa: { q: LocalizedText; a: LocalizedText }[];
  text: LocalizedText;
  alert: LocalizedText;
}

export interface ServicesPageData {
  title: LocalizedText;
  cards: LocalizedText[];
  tabs: ServicesPageTab[];
}

// Sahifadagi ikkala komponent bitta so'rovdan foydalanadi.
let request: Promise<ServicesPageData | null> | null = null;

const load = () => {
  if (!request) {
    request = fetch(`${import.meta.env.VITE_API_URL}/services-page`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
  }
  return request;
};

// Til bo'sh bo'lsa, o'zbekchasi ko'rsatiladi.
export const pick = (v: LocalizedText | undefined, lang: Lang) =>
  (v && (v[lang] || v.uzb)) || '';

// null: hali yuklanmagan yoki server javob bermadi. Bunda sayt eski (i18n) matnlarni ko'rsatadi.
export const useServicesPage = () => {
  const [data, setData] = useState<ServicesPageData | null>(null);

  useEffect(() => {
    let alive = true;
    load().then((d) => {
      if (alive) setData(d);
    });
    return () => {
      alive = false;
    };
  }, []);

  return data;
};
