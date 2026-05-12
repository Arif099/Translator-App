import { translate } from './translate.js';

function translateText() {
  const inputText = document.getElementById('inputText').value;
  const language = document.getElementById('language').value;
  const translated = translate(language, inputText);

  const displayText = translated
    ? `Translation: ${translated}`
    : 'Translation: Not found';

  document.getElementById('translatedText').innerHTML = displayText;
}

window.translateText = translateText;
