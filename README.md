# plannest

This is a minimal React project scaffold for **Plannest** (Goal Planner).  
Includes Tailwind CSS setup files and lucide-react icons. The app file `GoalPlannerApp.jsx` uses a pink theme by default.

## Quick start

1. Install dependencies:
```bash
npm install
```

2. Start dev server:
```bash
npm start
```

Open http://localhost:3000

## Notes
- This is a minimal scaffold to get you running quickly. It uses `react-scripts` (Create React App).
- After `npm install`, you should also run `npx tailwindcss -i ./src/index.css -o ./src/tailwind.output.css` only if you plan to build Tailwind separately; however CRA + postcss config included should process Tailwind automatically with `react-scripts`.
- If you want a Vite-based setup instead, say the word and I can pack that variant.