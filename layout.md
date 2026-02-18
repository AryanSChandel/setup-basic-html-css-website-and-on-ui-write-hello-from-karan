# Worst Website Ever: Layout and Positioning (PC/Desktop)

## General Layout
- The site is a single, extremely wide and tall page (min-width: 2000px), designed for desktop/PC screens.
- The background flashes rapidly with eye-burning colors, covering the entire viewport.
- All content is centered horizontally, but many elements are fixed or absolutely positioned for maximum chaos.

## Key Elements & Positioning

### 1. Blinking Background Overlay
- Covers the entire viewport (`position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 999998;`)
- Animates with rapid color changes and mix-blend for extra visual noise.

### 2. Fake Loading Overlay
- Covers the entire viewport on load (`position: fixed; z-index: 9999999;`)
- Centered spinner and text, large font, Papyrus style.

### 3. Audio, Cursor Trail, Popups
- Invisible components, but their effects (beeps, emoji trails, popups) appear anywhere on the screen.

### 4. "Dark Mode" Button
- Fixed to the top-right corner (`position: fixed; top: 20px; right: 30px; z-index: 10000;`)
- Large, bold, styled like a 90s button.

### 5. Marquees (Scrolling Text)
- Three marquees stacked at the top of the page, each with different directions and colors.
- Full width (`width: 100%`), height varies (40-60px).

### 6. Main Content Area
- Centered horizontally, with a neon green background (`background: #00FF00; min-width: 2000px; text-align: center;`)
- All main elements are inside this div.

#### a. "HOT DEALS!" Banner
- Fixed to the bottom-right corner (`position: fixed; bottom: 0; right: 0; z-index: 999999;`)
- Large, blinking, red/yellow.

#### b. Main Heading
- Large, blinking, rainbow, and shaking (`h1` with multiple CSS animations).
- Centered at the top of the main content.

#### c. Subheading
- Large, spinning, lime/red, Papyrus font.
- Directly below the main heading.

#### d. Visitor Counter & Browser Note
- Small, centered text below headings.

#### e. Navigation Bar
- Centered, wide, navy background, Papyrus font.
- Contains multiple links, some styled to be tiny or huge on hover.

#### f. Evading Buttons
- Three large buttons, spaced out horizontally.
- Buttons move away from the cursor on hover.

#### g. Disclaimer Block
- White box, left-aligned text, very small font, lots of repeated text.
- Below the buttons.

#### h. Animated Text
- Large, purple, Comic Sans text that changes size every 1.5 seconds.
- Centered.

#### i. Promo Block (Mac Mini)
- Centered, white/yellow box with a large image and Comic Sans/Papyrus text.
- Box has a magenta dotted border and shadow.

#### j. Emoji Row
- Centered row of large, spinning/blinking emojis.

#### k. Guestbook
- Purple box, centered, with a large heading, input, textarea, and another evading button.

#### l. Webring Footer
- Gray box, centered, with tiny text and links.

#### m. Main Footer
- Black bar, centered, with lime text, tiny font, and a blinking construction warning.

#### n. Audio
- Hidden audio element that plays a looping beep sound.

## Desktop-Only/PC Experience
- The layout is intentionally wide and not responsive; it will look broken or require horizontal scrolling on mobile.
- All fixed-position elements (button, banners, overlays) are sized and placed for large desktop screens.
- Font sizes, button sizes, and marquee heights are exaggerated for desktop viewing.

## Visual Hierarchy
- Most important/eye-catching: Blinking background, main heading, marquees, and fixed banners.
- Navigation and buttons are large and spaced for easy (or intentionally hard) clicking.
- Disclaimers and footers are small and less prominent, but still visible.

---

This layout is designed to maximize visual chaos and "bad" UX, especially on a large PC monitor. All elements are either fixed, centered, or oversized, with no attempt at mobile or tablet optimization.
