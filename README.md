# Student Leveling System

A UI prototype of a "Student Leveling System" for a college project. It turns study habits into RPG-style screens: levels, XP, stats, quests, missions, exams, badges and attendance. The design comes from a Figma file.

Live demo: https://lalkrishna-vp.github.io/student-hud/

Figma design: https://www.figma.com/design/xqXmNvEO2DNEqaodmA3ziz/Untitled?node-id=0-1

The app is a desktop-first React prototype. It uses mock data only. There is no real login and no backend.

## Screens

There are 17 screens:

1. Loading
2. Alert message
3. Login
4. Sign up
5. Player Profile
6. Attendance
7. Dashboard
8. Stats Panel
9. Subject Skills
10. Daily Quests
11. Weekly Missions
12. Exam Screen
13. Attainment
14. Inventory
15. Settings
16. Notifications
17. Session Terminated

## How to run

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The app starts on the Loading screen and moves to Login. On Login, use **USE DEMO ACCESS**, or type any student ID and password.

To make a production build:

```bash
npm run build
```

The build output goes to `dist/`. You can preview it with `npm run preview` on port 3000.

## Tech stack

- React 18
- Vite 6
- Plain CSS with keyframe animations
- `lucide-react` icons
- Local fonts from Fontsource: Oxanium (headings) and Rajdhani (body text)

## Mock data

All data lives in `src/data.js`: player, stats, subjects, quests, missions, badges, notes and notifications. The app keeps changes (quest ticks, toggles, read notifications) only in memory. **Data resets on reload.**

## Known gaps

- The avatar in `public/avatar.jpg` is a generated stand-in, not the original Figma asset.
- A few small texts and numbers are approximated from the Figma frames. The Alert message frame is blank in Figma, so that screen is an interpretation.
- The Figma Prototype tab needs a Figma sign-in, so screen transitions were chosen by hand.
- Fonts are the closest free picks, not the original Figma fonts.
- Two Figma typos are fixed: "LEAR" is shown as "LEARN", and "Conform password" is shown as "Confirm password".
- The 4th daily quest and notification cards 3 and 4 are not fully readable in Figma. Their wording is a stand-in, but the totals match Figma.
- Some extra interactive parts are added beyond Figma: a focus card on the Dashboard, tips on Stats, quick actions, item detail in Inventory, an exam battle-plan modal, and toast messages.

## Main source files

- `index.html` — page entry
- `src/main.jsx` — mounts the app and loads fonts and styles
- `src/App.jsx` — screen routing and toast messages
- `src/data.js` — all mock data
- `src/components/ui.jsx` — shared parts: icons, buttons, rings, meters, sidebar, top bar, profile chip
- `src/screens/AuthScreens.jsx` — Loading, Alert, Login, Sign up, Session Terminated
- `src/screens/PlayerScreens.jsx` — Player Profile and Attendance
- `src/screens/AppScreens.jsx` — Dashboard, Stats, Subjects, Quests, Missions, Exam, Attainment, Inventory, Settings, Notifications
- `src/styles.css` — base theme, auth screens, profile and attendance styles
- `src/app.css` — app screen styles and responsive rules
- `public/avatar.jpg` — generated avatar image
- `vite.config.js` — dev server host and port 3000
