export const LANGUAGES = {
    es: "Español",
    en: "Inglés",
    pt: "Portugués"
  };

export function getLanguage(languageId: string) {
  return LANGUAGES[languageId as keyof typeof LANGUAGES] || "Español";
}

