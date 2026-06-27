# Rule-Based Chatbot

This project is a simple chatbot that responds to user input using predefined rules. It does not use an API, database, or machine learning model. Everything runs in the browser with plain HTML, CSS, and JavaScript.

## Features

- Clean chat interface
- User and bot message bubbles
- Predefined response rules
- Keyword and pattern matching
- Random response selection for some rules
- Fallback responses when no rule matches
- Clear chat button
- Works by opening `index.html` directly

## Project Structure

```text
rule-based-chatbot/
  index.html   Page structure
  styles.css   Chat UI styling
  script.js    Chatbot rules and logic
  README.md    Explanation and run guide
```

## How To Run

Open this file in your browser:

```text
index.html
```

No installation is required.

You can also run it with a local server if you want:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## How The Chatbot Works

The chatbot follows a simple flow:

1. The user types a message.
2. JavaScript normalizes the message by making it lowercase and removing extra punctuation.
3. The bot checks each predefined rule.
4. If a rule pattern appears in the message, the bot returns a response for that rule.
5. If no rule matches, the bot returns a fallback response.

## Rule Example

Each rule has:

- a `name`
- a list of `patterns`
- a list of `responses`

```js
{
  name: "greeting",
  patterns: ["hello", "hi", "hey"],
  responses: [
    "Hello. I am RuleBot, a chatbot powered by predefined rules.",
    "Hi there. Ask me something and I will match it against my rule list.",
  ],
}
```

If the user types:

```text
hello chatbot
```

The bot finds the word `hello`, matches the `greeting` rule, and sends a greeting response.

## Main Functions

### `normalizeInput(text)`

Prepares user input for matching:

```js
function normalizeInput(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
```

This makes matching easier because `Hello!`, `HELLO`, and `hello` become similar.

### `getRuleBasedResponse(userMessage)`

Loops through the rules and finds the first matching pattern:

```js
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
```

### `addMessage(sender, text)`

Creates a message bubble and adds it to the chat window.

## Supported Topics

The chatbot includes rules for:

- greetings
- identity
- help
- time
- date
- weather
- jokes
- rules and pattern matching
- natural language processing
- thanks
- goodbye

## How To Add More Rules

Open `script.js` and add a new object to the `rules` array:

```js
{
  name: "study",
  patterns: ["study", "learn", "exam"],
  responses: [
    "A good study plan starts with small daily goals.",
  ],
}
```

The bot will automatically check the new rule when the user sends a message.

## Limitations

This chatbot is rule-based, so it only understands messages that match its predefined patterns. It does not truly understand language like a modern AI model. This is useful for learning the basics of natural language processing and conversation flow.
