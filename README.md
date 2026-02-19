# 🧠 Quizzical - A React Trivia Experience

**Quizzical** is a dynamic trivia application built with React. It challenges users with diverse questions fetched from the Open Trivia Database (OpenTDB), featuring a clean UI and real-time score tracking.

## 🚀 Features

- **Live API Integration:** Fetches fresh sets of 5 questions across various categories using the OpenTDB API.
- **HTML Entity Decoding:** Implements a custom parser to handle special characters (like `&quot;` or `&#039;`) for a seamless reading experience.
- **Smart Validation:** Prevents submission unless all questions have been answered, providing user feedback.
- **Instant Grading:** Highlights correct and incorrect answers with distinct visual cues once the quiz is checked.
- **Replayability:** One-click "Play Again" functionality to reset state and fetch a new batch of questions.

## 🛠️ Built With

- **React.js** (Functional Components, Hooks: `useState`, `useEffect`, `useCallback`)
- **CSS3** (Flexbox, Mobile-first design, `:has()` selector)
- **clsx** (Utility for constructing conditional class names)
- **Open Trivia Database API**
