# Premium Apple India Clone Website

This is a premium, high-fidelity responsive clone of the official **Apple India Homepage** (inspired by [apple.com/in](https://www.apple.com/in/)). It is built entirely from scratch using semantic HTML5, modern vanilla CSS3 (utilizing Flexbox, CSS Grid, and custom transitions), and lightweight Vanilla JavaScript.

## Features

### 1. Navigation
* **Glassmorphism Header:** Fixed, sticky glass-effect navigation bar with real backdrop-filter styling.
* **Apple Logo & Icons:** High-quality inline SVG paths for Apple logo, Search, and Shopping Bag icons.
* **Responsive Hamburger:** Interactive mobile menu transitioning smoothly from hamburger lines to a clean close cross (`X`).
* **Staggered Animations:** Staggered vertical entrance animations for mobile navigation link list items.

### 2. Premium Hero Banner & Sections
* **Hero Carousel & Sections:** Large visual presentation cards for major flagship products:
  * iPhone 16 Pro (Dark Mode Premium Layout)
  * iPhone 16 (Light Mode Color Layout)
  * MacBook Pro (Sleek Space Gray Layout)
  * iPad Pro (Thin profile M4 display Layout)
  * Apple Watch Series 10 (Polished Jet Black Classic Layout)
  * AirPods 4 (Minimal High-end Studio Layout)
* **Custom Typography:** Outfit/Inter-inspired typography for headers and subtexts matching Apple's precise sizes and letter spacing.
* **Visual Media Assets:** Premium original design renders loaded seamlessly behind texts.

### 3. Promotional Grid
* **Grid Spacing:** Grid layouts mimicking the two-column grid sections of the Apple India homepage.
* **Interactive Services:** Highlighting promotional content for:
  * Apple Intelligence (features glowing Siri-style radial canvas gradients)
  * Apple TV+ (features an interactive JavaScript carousel rotating current titles like *The Morning Show* and *Severance*)
  * Apple Music
  * Apple Arcade
  * Apple Fitness+
  * Apple Trade In (features a custom green recycling dynamic SVG illustration)

### 4. Animations & Transitions
* **Scroll Reveal:** Smooth viewport scroll entries that fade and slide elements upwards as they enter the screen using `IntersectionObserver`.
* **Zoom Effect:** Elegant image magnification zooms when hovering anywhere on hero banners and grid promotional cards.
* **Back-to-top Button:** Responsive scroll-position-triggered button that returns the viewport to header positions with smooth scrolling.

### 5. Mobile & Tablet Responsiveness
* **Flexible Grids:** Layouts dynamically rearranging columns based on standard viewports (Mobile, Tablet, Laptop, Desktop).
* **Footer Accordions:** Accordion toggles on mobile viewports for footer lists, keeping the page compact and scrollable.

---

## Directory Structure

```text
Apple-clone-website/
│
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
│
├── js/
│   └── script.js
│
├── assets/
│   ├── images/              # High-fidelity Apple-style visual renders
│   │   ├── hero_iphone16pro.png
│   │   ├── hero_iphone16.png
│   │   ├── hero_watch10.png
│   │   ├── hero_macbook.png
│   │   ├── hero_ipad.png
│   │   ├── hero_airpods.png
│   │   ├── promo_apple_intelligence.png
│   │   ├── promo_appletv.png
│   │   ├── promo_applemusic.png
│   │   ├── promo_applearcade.png
│   │   └── promo_fitness.png
│   ├── icons/
│   ├── logos/
│   └── videos/
│
└── README.md
```

---

## How to Run the Project Locally

No build tools, bundlers, or package installations are required. You can load this project directly in a browser.

### Option A: Open File directly
* Simply double-click the `index.html` file or drag it into any modern web browser.

### Option B: Local HTTP Server (Recommended)
Running through an HTTP server ensures that background resources, SVG alignments, and lazy loading functions work in a server environment.

Using Python:
1. Open terminal inside the `Apple-clone-website/` directory.
2. Run the command:
   ```bash
   python -m http.server 8000
   ```
3. Navigate to `http://localhost:8000` in your web browser.

Using Node.js (`http-server`):
1. Run:
   ```bash
   npx http-server ./
   ```
2. Open `http://localhost:8080` in your browser.
