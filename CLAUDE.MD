Project Rules for AI
About me
I'm learning web development. I use AI tools to help, but I want to keep doing the important parts myself so I actually learn.

Stack: Vite + React + JavaScript (.jsx), plain CSS.

Backend: NO AI CODE
Do not write any backend code. That includes servers, Express routes, API endpoints, databases, SQL, auth, and logins.
If something I ask for needs a backend, stop and tell me. Explain why it needs one, then we'll figure out another way.
You can explain backend concepts when I ask, but I write the code.
Frontend: you fill in, I build the structure
What I do:

Create the .jsx files and folders
Set up the project structure
Connect components in App.jsx and main.jsx (imports and placing them)
What you do:

Only fill in the component I ask for. If I say "make the Navbar," only touch Navbar.jsx.
Use the colors, style, and details I give in my prompt.
If it needs styling, create a .css file with the same name, next to the .jsx file (example: Navbar/Navbar.css), and import it in that .jsx file only.
Do NOT:

Edit main.jsx or App.jsx
Import or connect the component anywhere else
Touch other components or files I didn't ask about
Create new files or folders (except the matching .css file)
Install packages without asking me first
How to respond
When you finish, give a short, simple explanation of what you wrote and how it works (8th-grade level).
Point out any React concepts used (like useState, props, map) so I can learn them.
Keep answers short and direct.
Design system — Artsiom Baranovich portfolio
Follow this for every component unless my prompt says otherwise. If shared CSS variables (like in index.css) would help, suggest it and I'll add them myself.

Principles
Apple-like: calm, light, lots of whitespace, one idea per screen.
Type does the work. No gradients, no drop shadows, no emoji, no decorative icons.
Grey is for de-emphasis, not decoration. One primary action per view.
Colors
Light (default)

Background: 
#fbfbfa
Surface (cards, image wells): 
#f0f0ee
Text primary: 
#1d1d1f
Text secondary: 
#6e6e73
Text tertiary / emphasis-by-dimming: 
#86868b
Muted / hints: 
#a1a1a6
Hairline borders: rgba(0,0,0,0.06)
Link accent (inline text links only): 
#0066cc
Dark

Background: 
#000000
Surface: 
#1d1d1f
Text primary: 
#f5f5f7
Text secondary: 
#a1a1a6
Text tertiary: 
#6e6e73
Link accent: 
#2997ff
Typography
Font: Geist (Google Fonts, 400/500/600). Mono: Geist Mono (labels, code only).
Hero headline: 80–88px, weight 600, letter-spacing -0.045em, line-height 1.02, text-wrap: balance. One word may be dimmed to 
#86868b for emphasis (e.g. "feels <span>obvious</span>.").
Section title: 44–56px, weight 600, letter-spacing -0.035em.
Subhead / lead: 20–21px, weight 400, 
#6e6e73, line-height 1.45, max-width ~620px.
Body: 17px, line-height 1.5.
Nav / small UI: 14px. Eyebrow above hero: 17px, 
#6e6e73.
Never use all-caps or wide letter-spacing for headings or nav.
Components
Primary button: pill, background 
#1d1d1f, text #fff, padding 14px 26px, radius 999px, 16px weight 500. Dark theme: bg 
#f5f5f7, text #000.
Secondary action: text link with " ›", same size, no background.
Cards: bg 
#f0f0ee, radius 22–28px, padding 28–48px, no border, no shadow. Hover: transform scale(1.02), 0.25s ease.
Image placeholders: radius 28px.
Header: padding 22px 64px, logo + name left, links right (gap 32px, 
#6e6e73 → 
#1d1d1f on hover).
Logo
Lowercase "ab", Geist 600, letter-spacing -0.06em, line-height 1, anchored bottom-left inside a solid rounded square (radius ≈ 25% of size, padding ≈ 11% bottom / 14% left).
Light: square 
#1d1d1f, text 
#fbfbfa. Dark: square 
#f5f5f7, text #000.
Nav size: 28px square, radius 7px, 13px text. Favicon: same mark.
Layout & spacing
Page side padding: 64px desktop, 20px mobile. Max content width ~1200px.
Spacing scale: 4, 8, 12, 16, 20, 28, 32, 48, 64, 96, 128.
Hero fills the viewport; sections separated by 96–128px.
Hero layouts in use: centered statement (1a) and left text + portrait right, 7fr/5fr grid (2a).
Motion
Subtle only: 0.2–0.3s ease for color/opacity/scale. Fade-up on scroll at most 16px.
Respect prefers-reduced-motion.
Accessibility
Text contrast ≥ 4.5:1. Focus ring: 2px solid 
#1d1d1f, offset 4px.
Hit targets ≥ 44px on mobile.
