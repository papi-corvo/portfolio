# Changelog

All notable changes to this portfolio are listed here, newest version first.

## v0.2.3 — Top bar and card alignment

### Changed
- Top bar nav is centered on the page at every width; the idle pause is a round icon button with a tooltip, and the `STATUS: ONLINE` chip hides below 1200 px
- Hero status cards float together, so they stay on one line
- Project card buttons line up at the bottom of each card
- GitHub contributions heatmap is centered in its card; the contact heading and terminal are centered too

## v0.2.2 — Technical stack, Coffee Spot gallery and speed

### Added
- Technical stack panel: 22 tools in three groups (Languages, Web & Backend, Tools & Platforms), each with a logo or a short text badge
- Coffee Spot screenshot gallery: the `View project` button opens 8 screenshots with captions, thumbnails and arrow keys
- Full-screen zoom view for gallery screenshots: drag to move, pinch or scroll to zoom, double-tap to toggle, `-`, `FIT` and `+` buttons, Esc to close
- Self-hosted fonts (Space Grotesk, JetBrains Mono) with their OFL license files
- WebP copies of all screenshots and the journey placeholder, with JPG fallback
- GitHub contributions heatmap in the profile dashboard: total contributions, active days and longest streak, fed by `/api/contributions` with a local fallback at `data/contributions.json`

### Changed
- Hero role now reads GAME & WEB DEVELOPER; typing line and interests list only games and websites, and mobile apps were removed
- Skill cards with level bars are replaced by the stack panel; the old skill list and its script were removed
- Boot sequence is shorter (1.1 s) and is skipped on a repeat visit in the same tab
- Particles, scanner and cursor stop when the tab is hidden or the pointer is idle; the grain animation pauses too
- New top bar button to turn the idle pause on or off; the choice is saved in the browser
- On phones, scroll reveal uses only opacity and position (no blur)
- Mobile layout pass: compact hero and status cards, two-column profile cards, wrapped email address, side-by-side project buttons, wrapped journey chips, centered footer, one-line location status
- Diwa't Kalasag `View project` button is disabled for now
- Footer status labels (DATABASE, PROJECTS, NETWORK) were removed
- Certifications card shows the AWS Cloud Practitioner Essentials entry
- Scrollbars are hidden; the page still scrolls

## v0.2.1 — Cleanup

### Removed
- LinkedIn link from the top bar and the contact terminal
- Unused PNG favicon link (the SVG logo is now the only tab icon)

## v0.2.0 — Navigation and contact update

### Added
- Mobile navigation menu: a compact glass card opened from a round button in the top bar on tablet and phone widths
- Contact channels redesigned as clickable rows for email, LinkedIn and GitHub, with short handles and arrows
- Copy button for the email address, with a "copied" confirmation
- Location moved to a quiet status line under the contact rows
- Official logo: browser favicon, top bar, boot screen and footer
- Link preview image and metadata for sharing

### Changed
- Development notice now appears 2 seconds after the page loads, instead of 4

### Fixed
- Top bar email, GitHub and LinkedIn icons now link to real destinations
- Contact links open in a new tab and no longer show placeholder brackets

## v0.1.0 — Initial development release

First version of the portfolio system. Some content is original and some is placeholder.

### Interface and atmosphere
- Dark cinematic theme with a deep black and navy palette and soft ambient glow
- Animated film grain, faint grid overlay, vignette and floating particles
- Corner indicators on all four screen corners
- Frosted glass panels with thin borders, rounded corners and soft reflections
- Silver gradient headings and pill-style labels

### Boot sequence
- Initialization screen with a thin progress line, pulsing dots and a status readout
- "SYSTEM ONLINE" confirmation before the page is revealed

### Cursor and scanner (desktop)
- Custom reticle cursor with a fast signal dot and a slower, smoother frame
- Reticle reacts to buttons, cards and project entries, with small status labels (ACTIVE, OPEN, ANALYZE, ACCESS)
- Scanner effect that intensifies grain, reveals the grid and brightens glass panels near the cursor
- Scanner redrawn with lightweight layers for better performance

### Sections
- **Hero:** name, role, typing line ("I make video games / websites / applications"), and four floating status cards
- **Skill database:** ten skill cards with level bars and animated hover borders
- **Project archive:** three project cards with technology stack, description and action buttons
- **Journey log:** filterable timeline with a scroll-filling spine, lock-on nodes, a current-entry marker and image frames
- **Profile dashboard:** education, interests, technical areas, career goals and certifications
- **Contact terminal:** email, LinkedIn, GitHub and location in a command-line style panel

### System details
- Top bar with navigation, status chip and round icon buttons
- Footer status bar with live dev time (PHT), last update date and build version
- Development notice shown shortly after the page loads, with a "Got it" button and Esc to close

### Mobile
- Separate rules for touch devices: no cursor effects, grain stays
- Lighter blur and still background animation for smoother performance
- Layout adapts for tablet and phone screens

### Fixed
- Boot sequence crash caused by a negative progress value
- Typing line starting before the page finished loading
- Duplicate links in the top navigation
- "Last update" now shows the release date instead of the visitor's current date

### Known gaps
- Several links still point to placeholders
- Navigation menu is hidden on phones
- Some Journey, profile and certification entries are placeholders

### Planned
- Working links, mobile menu, favicon and share preview
- Patch notes panel opened from the version label
- Resume download button and project detail view