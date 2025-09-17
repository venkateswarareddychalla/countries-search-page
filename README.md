## Countries Search Page

A responsive page to browse countries and their populations. Uses Bootstrap for layout, custom CSS for styling, and a small JS script to fetch and render data.

### What this project does
- Fetches countries from `https://apis.ccbp.in/countries-data` on page load.
- Shows a loader while the initial data is being fetched.
- Renders each country as a card with its flag, name, and population.
- Lets you type a query and press Enter to filter by country name.
- Briefly shows the loader before rendering the filtered results for better UX.
- Ensures consistent spacing between cards and prevents right-column overlap on wider screens.

### How it’s built
- HTML (`index.html`): Bootstrap grid layout, search input, and loader placeholder.
- CSS (`style.css`): Card styling, spacing between cards, centered/narrowed search input.
- JavaScript (`index.js`): Fetch countries, render cards, and Enter-to-search with loader.

### Run locally
- Open `index.html` directly in a browser, or start a simple local server:

```bash
# Python 3
python -m http.server 8080
# Visit http://localhost:8080
```

### Project structure
```
countries-search-page/
  ├─ index.html
  ├─ index.js
  ├─ style.css
  └─ README.md
```

### Notes on UI/UX choices
- The Bootstrap column wraps an inner `.country-card` element. The column gets `mb-4` for spacing; the card has `height: 100%` to avoid overlap.
- The search input is centered and kept to a comfortable max width.
- Search triggers on Enter to avoid re-rendering on every keystroke; a short loader display improves perceived responsiveness.
