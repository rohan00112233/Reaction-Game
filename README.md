# Reaction Speed Game

A simple browser-based reaction game built with **Next.js**, **React**, **Tailwind CSS**, and **Framer Motion**.  
Test your reflexes as targets appear faster with each round. Track your best score and restart anytime!

## Live Demo  
[https://reaction-speed-nwexvsna8-rohans-projects-60e2c689.vercel.app](https://reaction-speed-nwexvsna8-rohans-projects-60e2c689.vercel.app)

---

## Features
- **Responsive design** (works on desktop & mobile)
- **Smooth animations** using Framer Motion
- **Score tracking + best score stored in localStorage**
- **Restart button** to play again instantly
- **Pause/resume option**
- **Leaderboard stub (mock JSON)**

---

## How to Play
1. Start the game from the homepage.  
2. Click the target as soon as it appears.  
3. Speed increases after each round.  
4. Try to beat your best score!

---

## Setup Instructions (Run Locally)
```bash
# Clone the repository
git clone <your-repo-url>
cd reaction-speed

# Install dependencies
npm install

# Start development server
npm run dev


The app will run on http://localhost:3000.

Known Issues

Some mobile browsers may delay audio feedback slightly.

Leaderboard is currently mock data only (no backend).

Tech Stack

Framework: Next.js (React)

Styling: Tailwind CSS

Animations: Framer Motion

Deployment: Vercel