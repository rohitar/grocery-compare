# Grocery Compare - Smart Shopping

A beautiful, modern, and responsive web application designed to help users quickly compare grocery product prices across multiple platforms (Zepto, Blinkit, BigBasket).

## Technologies Used
- **HTML5**: Semantic structure.
- **CSS3**: Vanilla CSS using custom variables (`:root`), Flexbox, Grid, and Glassmorphism effects for a highly modern and aesthetic UI.
- **JavaScript (ES6)**: Vanilla JS handles mock database filtering, dynamic DOM manipulation, and sorting logic.

## Installing as a Chrome Extension

This project includes a `manifest.json` that packages it as a Chrome extension. When installed, clicking the extension icon opens the grocery comparison dashboard in a new tab.

### Prerequisites
- Google Chrome (or any Chromium-based browser: Brave, Edge, Arc, etc.)
- The project files cloned or downloaded to your local machine

### Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd grocery-compare
   ```
   Or download and unzip the project folder to a known location on your machine.

2. **Open Chrome Extensions page**
   Navigate to `chrome://extensions` in your browser's address bar.

3. **Enable Developer Mode**
   Toggle the **Developer mode** switch in the top-right corner of the Extensions page.

4. **Load the unpacked extension**
   - Click the **Load unpacked** button (top-left).
   - In the file picker, select the root `grocery-compare` folder (the one containing `manifest.json`).
   - Click **Select Folder** (or **Open**).

5. **Pin the extension (optional)**
   Click the puzzle-piece icon in the Chrome toolbar, find **OmniCart Live Scraper**, and click the pin icon so it appears in your toolbar.

6. **Launch the app**
   Click the extension icon in the toolbar. A new tab will open with the Grocery Compare dashboard.

> **Note:** Any time you edit the source files, go back to `chrome://extensions` and click the **refresh** icon on the extension card to reload your changes.

---

## Running the Application
Since this project relies entirely on client-side web technologies and requires no bundlers (like Webpack or Vite):

**Option 1: Direct File Access (Easiest)**
1. Simply double-click on `index.html` inside the project folder.
2. It will open in your default web browser and run perfectly.

**Option 2: Local Web Server (Recommended for development)**
If you have Python installed, you can run:
```bash
python3 -m http.server 8000
```
Then navigate to `http://localhost:8000` in your browser.

## Using the App
- **Search**: Start typing in the search bar (e.g., "milk", "bread", "eggs", "onion"). The multi-pane layout instantly updates to show matched products.
- **Sort**: Use the dropdown near the search bar to sort results by "Price: Low to High" or "Price: High to Low". The sorting is applied simultaneously across all platform panes.

## Extending the Project
The application is structured to easily support scaling up with more platforms and real APIs.

### 1. Adding More Mock Data
Open `script.js` and locate the `MOCK_DB` array. Simply add a new product object following the existing structure.

### 2. Adding a New Platform
1. **HTML**: In `index.html`, copy one of the `<section class="platform-pane">` blocks and paste it inside the `<main class="platforms-grid">`. Change its class names, `data-platform`, and `id` to reflect the new platform (e.g., `brand-swiggy`, `swiggy-list`).
2. **CSS**: In `style.css`, add the brand color variable under `:root` (e.g., `--brand-swiggy: #fc8019`), and set up the corresponding classes `.brand-swiggy` and `.platform-pane[data-platform="swiggy"]`.
3. **Mock Data**: In `script.js`, add the new platform's price entry within each product object in `MOCK_DB`.
4. **JS Logic**: In `script.js` under `lists`, register the new HTML element. Under `renderResults`, add the new platform key to the `['zepto', 'blinkit', 'bigbasket', 'swiggy']` array loop.

### 3. Integrating Real APIs
If you have access to scraping endpoints or actual platform APIs:
1. Replace the `MOCK_DB` filtering inside `renderResults` with `fetch()` calls to your backend API route.
2. Ensure your backend normalizes the product payloads to map smoothly into the `renderCard` function.
