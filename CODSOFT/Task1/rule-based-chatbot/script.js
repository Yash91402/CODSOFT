const chatMessages = document.querySelector("#chatMessages");
const chatForm = document.querySelector("#chatForm");
const userInput = document.querySelector("#userInput");
const clearChatButton = document.querySelector("#clearChat");

const fallbackResponses = [
  "I am not sure how to answer that yet. Try asking about my rules, the time, weather, jokes, or help.",
  "I did not find a matching rule for that message. Could you rephrase it?",
  "That is outside my current rule set, but I can respond to greetings, thanks, jokes, and simple questions.",
];

const rules = [
  {
    name: "greeting",
    patterns: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
    responses: [
      "Hello. I am RuleBot, a chatbot powered by predefined rules.",
      "Hi there. Ask me something and I will match it against my rule list.",
    ],
  },
  {
    name: "identity",
    patterns: ["who are you", "your name", "what are you"],
    responses: [
      "I am RuleBot, a simple chatbot that uses pattern matching instead of machine learning.",
      "I am a rule-based chatbot. I look for keywords and choose a prepared response.",
    ],
  },
  {
    name: "help",
    patterns: ["help", "what can you do", "commands", "options"],
    responses: [
      "You can ask me about greetings, time, date, weather, jokes, rules, chatbot basics, or say thanks.",
    ],
  },
  {
    name: "time",
    patterns: ["time", "current time", "what time"],
    responses: [() => `The current time is ${new Date().toLocaleTimeString()}.`],
  },
  {
    name: "date",
    patterns: ["date", "today", "day is it"],
    responses: [() => `Today is ${new Date().toLocaleDateString()}.`],
  },
  {
    name: "weather",
    patterns: ["weather", "rain", "temperature", "forecast"],
    responses: [
      "I cannot check live weather because I do not use the internet, but I can remind you to look outside or check a weather app.",
    ],
  },
  {
    name: "joke",
    patterns: ["joke", "funny", "make me laugh"],
    responses: [
      "Why did the chatbot bring a notebook? Because it wanted to follow the rules.",
      "I tried to learn machine learning, but my if-else statements told me to stay in my lane.",
    ],
  },
  {
    name: "rules",
    patterns: ["rule", "rules", "pattern", "matching", "if else", "if-else"],
    responses: [
      "Rule-based chatbots compare your input with predefined patterns. When a match is found, the bot returns the response for that rule.",
      "This chatbot normalizes your message, searches for matching keywords, and uses a fallback response if no rule matches.",
    ],
  },
  {
    name: "nlp",
    patterns: ["nlp", "natural language", "language processing"],
    responses: [
      "Natural language processing helps computers work with human language. This project shows the simplest version: matching text patterns to responses.",
    ],
  },
  {
    name: "thanks",
    patterns: ["thanks", "thank you", "thx"],
    responses: ["You are welcome.", "Happy to help."],
  },
  {
    name: "goodbye",
    patterns: ["bye", "goodbye", "see you", "exit"],
    responses: ["Goodbye. Come back when you want to test more rules.", "See you later."],
  },
];

function normalizeInput(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function pickRandom(items) {
  const index = Math.floor(Math.random() * items.length);
  return items[index];
}

function getRuleBasedResponse(userMessage) {
  const normalizedMessage = normalizeInput(userMessage);

  for (const rule of rules) {
    const matched = rule.patterns.some((pattern) => normalizedMessage.includes(pattern));

    if (matched) {
      const response = pickRandom(rule.responses);
      return typeof response === "function" ? response() : response;
    }
  }

  return pickRandom(fallbackResponses);
}

function addMessage(sender, text) {
  const message = document.createElement("div");
  const bubble = document.createElement("div");

  message.className = `message ${sender}`;
  bubble.className = "bubble";
  bubble.textContent = text;

  message.appendChild(bubble);
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendBotMessage(text, delay = 350) {
  window.setTimeout(() => {
    addMessage("bot", text);
  }, delay);
}

function resetChat() {
  chatMessages.innerHTML = "";
  addMessage("bot", "Hello. I am RuleBot. Type a message and I will answer using predefined rules.");
  addMessage("bot", "Try: hello, what can you do, tell me a joke, what time is it, or explain rules.");
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const message = userInput.value.trim();
  if (!message) {
    return;
  }

  addMessage("user", message);
  userInput.value = "";

  const response = getRuleBasedResponse(message);
  sendBotMessage(response);
});

clearChatButton.addEventListener("click", resetChat);

resetChat();
