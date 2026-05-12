const translations = {
  malay: {
    morning: 'pagi',
  },
};

export function translate(language, inputText) {
  return translations[language][inputText];
}
