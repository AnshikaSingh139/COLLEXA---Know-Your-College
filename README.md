# COLLEXA – Know Your College. Own Your Future.
React + TypeScript + Tailwind CSS + React Router + Lucide. Prototype using **localStorage** and **DEMO data**.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```
Requires Node 18+.

## Demo logins
- Sign up as Aspiring Student / Current Student / Alumni (role-based dashboards).
- Admin: `admin@collexa.demo` / `admin123` (demo only).

## Structure
`src/data/db.ts` (single demo dataset: fictional colleges, seniors, scholarships) · `src/context/Store.tsx` (auth, shortlist, compare, chats, sessions – localStorage) · `src/components/ui.tsx` (Navbar, Sidebar, Footer, CollegeCard, SeniorCard…) · `src/pages/*`.

## Visual design
Palette (burgundy / wine / beige / ivory / charcoal / muted gold / taupe) and fonts (Cormorant Garamond + Playfair Display headings, Inter body) are defined in `tailwind.config.js` and `src/index.css`. Illustrated sample scenes and portraits are generated in `src/components/Scene.tsx`; they are shown automatically whenever a real photo is missing.

## Images and videos
See `public/images/README.txt` for the exact file names. Galleries, lightbox and the video player live in `src/components/Media.tsx`; all media is configured centrally in `src/data/media.ts`. Missing files show a placeholder; missing videos show 'Tour Coming Soon'.

## Important limitations (honest notes)
- Colleges, students, reviews and scholarships are fictional illustrative content (one central database in `src/data/db.ts`). No real official links are included.
- Auth is a browser-only demo (plain-text passwords in localStorage). **Do not use for real users.** Use Supabase Auth + Row Level Security for production (not wired in yet; keep keys in `.env`, never in code).
- Messaging, senior acceptance, video counselling and the "meeting" are simulated (buttons labelled Demo/Simulated).
- Ask COLLEXA is a rule-based demo over the dataset, not a live AI.
- Video uploads store metadata only. Admin college/scholarship editing is marked Coming Soon. State is per-browser, not per-user.
- Not yet implemented: Supabase, per-user data separation, real images, full course detail pages.

## Accounts (demo only)
Each account has separate data in this browser (localStorage key `collexa_v2`). Passwords are stored as salted SHA-256 hashes. This is not production security: use a real backend for authentication. Open via localhost or HTTPS.

## Run in VS Code
1. Stop any old dev server (Ctrl+C) and close old COLLEXA tabs.
2. Extract into a new, empty folder and open the `collexa` folder (the one with package.json).
3. In the terminal: `npm install`, then `npm run dev`.
4. Open http://localhost:5173 and press Ctrl+Shift+R.
