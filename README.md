# Wordle React Clone

A responsive Wordle-inspired five-letter word game built with React and Vite.

## Features
- Six attempts, five letters per attempt
- Physical keyboard and clickable virtual keyboard
- Enter and Backspace support
- Correct / present / absent feedback
- Duplicate-letter-aware evaluation
- Keyboard color synchronization
- Win and loss states, solution reveal, and restart
- Help dialog

## Run locally
1. Install Node.js (18 or newer recommended).
2. Open this folder in VS Code or a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## GitHub
Create a new **public** repository on your GitHub account, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Build Wordle React clone"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/wordle-clone.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Notes
- The game uses a small built-in word list in `src/App.jsx`. You can add more five-letter words to `WORDS`.
- This is an educational Wordle-inspired clone, not the official Wordle game.
