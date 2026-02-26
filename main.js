import { baseKeywords } from './baseKeywords.js';
import { extraWords } from './extraKeyword.js';

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function generateRandomKeyword() {
  const base = baseKeywords[getRandomInt(baseKeywords.length)];
  const shouldAddExtra = Math.random() < 0.7;
  if (shouldAddExtra) {
    const extra = extraWords[getRandomInt(extraWords.length)];
    return `${base} ${extra}`;
  }
  return base;
}

document.getElementById("random-search-btn").addEventListener("click", () => {
  const keyword = generateRandomKeyword();
  const encoded = encodeURIComponent(keyword);

  const KINDLE_UNLIMITED_PARAM = "rh=n%3A2250738051%2Cp_n_feature_nineteen_browse-bin%3A3169286051";
  const url = `https://www.amazon.co.jp/s?k=${encoded}&${KINDLE_UNLIMITED_PARAM}`;

  window.open(url, '_blank');
});
