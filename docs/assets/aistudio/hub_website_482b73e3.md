Build a single-page personal & creative project hub website using clean HTML, CSS, and vanilla JavaScript. 

CORE PURPOSE & STRUCTURE:
- This is NOT a gaming website; it is a personal project and social directory hub linking to my external websites, creative portfolios, tools, and social profiles.
- Keep the content structure minimal, scannable, and clutter-free:
  1. Compact Header / Hero Section: Features my name/alias, a sharp one-line positioning statement (no corporate buzzwords), and a subtle scroll cue.
  2. Primary Project Grid: A responsive grid of clickable project cards. Each card consists ONLY of:
     - A clean 16:9 thumbnail image/preview
     - A bold title
     - A very short 1-line description (8–12 words max)
     - The ENTIRE card must be a single clickable anchor (`<a>`) linking out to the respective project URL. Do not add extra buttons, tags, or QR codes inside the cards.
  3. Social & Quick Links Strip / Compact Footer: Clean icon + label pills linking to my socials and central Linktree.

VISUAL & AESTHETIC DIRECTION (INSPIRED BY ROCKSTARGAMES.COM/VI):
- Sun-drenched Vice City / Leonida tropical twilight meets high-contrast neo-noir editorial design.
- Color Palette:
  - Deep midnight plum / dark obsidian base (`#0B0914` and `#131022`) for high-contrast legibility.
  - Warm sunset gradient accents blending electric magenta (`#FF2A85`), vibrant coral-orange (`#FF6B4A`), warm golden dusk (`#FFB347`), and electric palm-cyan (`#00E5FF`).
  - Translucent dark glass surfaces (`rgba(19, 16, 34, 0.72)` with `backdrop-filter: blur(14px)`) and ultra-thin gradient or hairline borders (`rgba(255, 255, 255, 0.12)`).
- Atmospheric Depth & Texture:
  - Subtle, fixed full-viewport ambient sunset glow / mesh gradient backdrop behind the dark container layers so the page feels warm, atmospheric, and cinematic without overpowering the content.
  - Very fine, non-intrusive film grain overlay (`opacity: 0.03–0.04`) across the background for an analog/editorial finish.

TYPOGRAPHY:
- Display / Headings: Bold, condensed, high-impact grotesque sans-serif (e.g., 'Oswald', 'Bebas Neue', or tight-tracked 'Montserrat' 800/900) in uppercase or crisp title case, with tight letter-spacing and clean contrast.
- Body / Card Descriptions: Clean, modern geometric/humanist sans-serif (e.g., 'Inter' or 'Roboto') with comfortable readability, soft off-white (`#F4F2F8`) for titles, and muted lavender-gray (`#A9A3B8`) for 1-line descriptions.

INTERACTIVITY, SCROLL & MOTION (GTA VI WEBSITE FEEL):
- Smooth, weighted scroll-reveal animations: Cards and sections gently fade and translate upward (`translateY(24px)` to `0`) as they enter the viewport using `IntersectionObserver`.
- Subtle Parallax Hero Depth: As the user scrolls down from the hero header, apply a gentle parallax offset and opacity fade to the hero title and ambient background glow.
- Signature Card Hover & Tap States:
  - Hovering over a card smoothly elevates it (`translateY(-6px)`), slightly zooms the 16:9 thumbnail (`scale(1.04)` over `0.45s cubic-bezier(0.22, 1, 0.36, 1)`), and illuminates the card border with a warm sunset-to-cyan gradient glow.
  - Include a subtle specular sheen sweep across the thumbnail on hover.
- Keep everything fast, lightweight, responsive across desktop and mobile, and 100% functional without external heavy frameworks.