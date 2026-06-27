# AI Mini Projects Collection

This repository contains three beginner-friendly AI and rule-based web projects built with HTML, CSS, and JavaScript. Each project is self-contained and includes its own guide.

## Projects

| Project | Description | Main Concepts |
| --- | --- | --- |
| Rule-Based Chatbot | A chatbot that responds to user messages using predefined rules and pattern matching. | If-else logic, keyword matching, conversation flow |
| Tic-Tac-Toe AI | A playable Tic-Tac-Toe game against an unbeatable AI opponent. | Minimax, Alpha-Beta Pruning, game theory |
| Local Image Captioning AI | A browser-based image captioning demo that analyzes uploaded images locally. | File upload, base64 conversion, Canvas API, pixel analysis |

## Folder Structure

```text
outputs/
  rule-based-chatbot/
    index.html
    styles.css
    script.js
    README.md

  tic-tac-toe-ai/
    index.html
    styles.css
    script.js
    README.md

  image-captioning-ai/
    package.json
    server.js
    public/
      index.html
      styles.css
      app.js
    README.md
```

## 1. Rule-Based Chatbot

The Rule-Based Chatbot is a simple conversational app that replies to user input by checking predefined patterns.

### Features

- Clean chat interface
- Predefined chatbot rules
- Keyword and pattern matching
- Random response selection
- Fallback responses for unknown messages
- No API or backend required

### How To Run

Open:

```text
outputs/rule-based-chatbot/index.html
```

### Example Inputs

```text
hello
what can you do
tell me a joke
what time is it
explain rules
```

## 2. Tic-Tac-Toe AI

The Tic-Tac-Toe AI project is a classic game where the human player plays against an unbeatable computer opponent.

### Features

- Human player as `X`
- AI player as `O`
- Score tracking
- New round and reset score buttons
- Winning-square highlight
- Minimax algorithm with Alpha-Beta Pruning

### How To Run

Open:

```text
outputs/tic-tac-toe-ai/index.html
```

### How The AI Works

The AI checks every possible future move using the Minimax algorithm. It scores outcomes like this:

```text
AI win      +10
Draw          0
Human win   -10
```

The AI chooses the move with the best score, which makes it impossible to beat when the algorithm is used correctly.

## 3. Local Image Captioning AI

The Local Image Captioning AI project lets users upload a JPG or PNG image and generate a descriptive caption without using an external API.

### Features

- JPG and PNG upload support
- Image preview
- Base64 conversion in the browser
- Local image analysis with the Canvas API
- Captions based on brightness, color tone, contrast, orientation, and composition
- No Claude API, no OpenAI API, and no API key required

### How To Run

Open:

```text
outputs/image-captioning-ai/public/index.html
```

Or run the optional local server:

```bash
cd outputs/image-captioning-ai
npm start
```

Then open:

```text
http://localhost:3000
```

### Important Note

This project does not use a real vision model. It generates captions from local image statistics, so it can describe visual qualities such as brightness and color, but it cannot reliably identify exact objects like people, animals, cars, or buildings.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js for the optional image-captioning static server
- Canvas API
- Minimax algorithm
- Rule-based pattern matching

## How To Use This Repository

1. Download or clone the repository.
2. Open the `outputs` folder.
3. Choose one of the three project folders.
4. Open the project HTML file in your browser.
5. Read the individual project `README.md` for a deeper explanation.

## Learning Outcomes

After exploring these projects, you will understand:

- How rule-based chatbots match user input to responses
- How game AI can use search algorithms to choose optimal moves
- How image files can be previewed and converted to base64 in the browser
- How local pixel analysis can create simple image descriptions
- How to organize multiple beginner AI projects in one repository

## License

This project is open for learning, practice, and educational use.
