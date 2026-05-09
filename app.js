const emotionProfiles = [
  {
    label: "Frustração",
    tone: "A pessoa provavelmente está frustrada e quer reconhecimento do problema antes de avançar.",
    risk: "Médio a alto se a resposta ignorar o combinado ou tentar minimizar o incômodo.",
    reply: "Reconheça o impacto, peça desculpas se houver falha e proponha um próximo passo claro.",
    words: ["frustrado", "frustrada", "chateado", "chateada", "irritado", "irritada", "cansado", "cansada", "de novo", "ninguém", "combinamos", "atraso", "problema", "falha"],
    weight: 4,
  },
  {
    label: "Urgência ou ansiedade",
    tone: "A mensagem sugere pressão por resposta, incerteza ou necessidade de alinhamento rápido.",
    risk: "Médio: a demora pode ser interpretada como descaso.",
    reply: "Responda com prazo, prioridade e uma confirmação objetiva do que será feito.",
    words: ["urgente", "hoje", "agora", "preciso", "preocupado", "preocupada", "ansioso", "ansiosa", "prazo", "quando", "retorno", "resposta"],
    weight: 3,
  },
  {
    label: "Defensividade",
    tone: "A pessoa parece se proteger de culpa ou cobrança e pode estar pedindo justiça na interpretação.",
    risk: "Alto se a conversa virar acusação ou disputa de versões.",
    reply: "Evite acusar. Separe fatos de intenção e convide a pessoa para reconstruir o contexto juntos.",
    words: ["não foi minha culpa", "eu avisei", "como falei", "já tinha", "sempre", "nunca", "injusto", "responsabilidade", "cobrança"],
    weight: 4,
  },
  {
    label: "Tristeza ou desmotivação",
    tone: "Há sinais de desapontamento, baixa energia ou sensação de não ser ouvido.",
    risk: "Médio: pode virar afastamento silencioso se não houver acolhimento.",
    reply: "Valide o sentimento, pergunte o que ajudaria e ofereça uma conversa com segurança psicológica.",
    words: ["triste", "desanimado", "desanimada", "decepcionado", "decepcionada", "não adianta", "tanto faz", "sem sentido", "sozinho", "sozinha"],
    weight: 4,
  },
  {
    label: "Satisfação ou abertura",
    tone: "A pessoa demonstra colaboração, gratidão ou disposição para resolver o assunto.",
    risk: "Baixo, desde que a resposta mantenha clareza e reciprocidade.",
    reply: "Agradeça, confirme os próximos passos e mantenha o canal aberto para ajustes.",
    words: ["obrigado", "obrigada", "perfeito", "ótimo", "boa", "feliz", "concordo", "vamos", "podemos", "agradeço", "combinado"],
    weight: 2,
  },
];

const neutralProfile = {
  label: "Neutro ou informativo",
  tone: "A mensagem parece mais objetiva do que emocional, com poucos sinais afetivos explícitos.",
  risk: "Baixo, mas vale confirmar entendimento se o tema for sensível.",
  reply: "Responda com clareza, confirme o contexto e pergunte se existe algum ponto emocional por trás da solicitação.",
};

const form = document.querySelector("#message-form");
const textarea = document.querySelector("#message-input");
const sampleButton = document.querySelector("#sample-button");
const emptyState = document.querySelector("#empty-state");
const result = document.querySelector("#result");
const sentimentBadge = document.querySelector("#sentiment-badge");
const confidenceValue = document.querySelector("#confidence-value");
const confidenceBar = document.querySelector("#confidence-bar");
const rationalSummary = document.querySelector("#rational-summary");
const signalsList = document.querySelector("#signals-list");
const riskLevel = document.querySelector("#risk-level");
const replySuggestion = document.querySelector("#reply-suggestion");

const sampleMessage = "Entendi, mas fiquei frustrado porque combinamos outro prazo e ninguém avisou. Preciso de um retorno hoje para não atrasar meu trabalho de novo.";

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function countOccurrences(text, term) {
  const normalizedTerm = normalizeText(term);
  const escapedTerm = normalizedTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matches = text.match(new RegExp(`\\b${escapedTerm}\\b`, "g"));
  return matches ? matches.length : 0;
}

function analyzeMessage(message) {
  const normalizedMessage = normalizeText(message);
  const scoredProfiles = emotionProfiles.map((profile) => {
    const matchedWords = profile.words.filter((word) => countOccurrences(normalizedMessage, word) > 0);
    const punctuationBoost = /!{2,}|\?{2,}|[A-ZÁÉÍÓÚÃÕÇ]{5,}/.test(message) ? 2 : 0;
    const score = matchedWords.length * profile.weight + punctuationBoost;

    return { ...profile, matchedWords, score };
  });

  const bestProfile = scoredProfiles.sort((a, b) => b.score - a.score)[0];
  const totalScore = scoredProfiles.reduce((sum, profile) => sum + profile.score, 0);

  if (!bestProfile || bestProfile.score === 0) {
    return {
      ...neutralProfile,
      confidence: 42,
      signals: "Poucos marcadores emocionais explícitos foram encontrados.",
    };
  }

  const confidence = Math.min(92, Math.max(52, Math.round((bestProfile.score / Math.max(totalScore, 1)) * 100)));
  const signals = bestProfile.matchedWords.length
    ? bestProfile.matchedWords.map((word) => `“${word}”`).join(", ")
    : "Pontuação intensa ou uso de caixa alta sugerem carga emocional.";

  return {
    label: bestProfile.label,
    tone: bestProfile.tone,
    risk: bestProfile.risk,
    reply: bestProfile.reply,
    confidence,
    signals,
  };
}

function renderAnalysis(analysis) {
  emptyState.hidden = true;
  result.hidden = false;
  sentimentBadge.textContent = analysis.label;
  confidenceValue.textContent = `${analysis.confidence}%`;
  confidenceBar.style.width = `${analysis.confidence}%`;
  rationalSummary.textContent = analysis.tone;
  signalsList.textContent = analysis.signals;
  riskLevel.textContent = analysis.risk;
  replySuggestion.textContent = analysis.reply;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = textarea.value.trim();

  if (!message) {
    textarea.focus();
    return;
  }

  renderAnalysis(analyzeMessage(message));
});

sampleButton.addEventListener("click", () => {
  textarea.value = sampleMessage;
  renderAnalysis(analyzeMessage(sampleMessage));
});
