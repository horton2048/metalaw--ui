# AGENTS.md - MetaLaw Contract Review App

## Project Overview

MetaLaw is a minimalist, AI-powered contract review application built with React 18 and Tailwind CSS. It analyzes DOCX files for legal risks across 4 categories: Critical, Legal, Ambiguity, and Format.

**Tech Stack:**
- React 18 (via CDN, Babel-transformed JSX)
- Tailwind CSS (via CDN)
- External libs: Mammoth.js (DOCX parsing), JSZip (DOCX manipulation), FileSaver.js
- Fonts: Inter (UI), Libre Baskerville (Document), Roboto Mono (Data)

**Architecture:**
- No build step - vanilla HTML/JS with Babel runtime transpilation
- All components are global functions, loaded via `<script type="text/babel">` tags
- State managed in root `App` component, passed down via props
- Utils exposed on `window` object for cross-module access

---

## Commands

This is a static frontend application with no build system. To run:

```bash
# Serve locally (any static server)
npx serve .
python -m http.server 8000

# No lint, test, or build commands - this is a pure HTML/JS app
```

---

## Code Style Guidelines

### Naming Conventions
- **Components:** PascalCase (e.g., `Navbar`, `HomeView`, `ResultPage`)
- **Utility Functions:** camelCase, exposed on `window` (e.g., `window.parseDocxToText`)
- **State Variables:** camelCase with descriptive names (e.g., `selectedFile`, `analysisResults`)
- **Props:** camelCase, use destructuring in component signatures
- **Translation Keys:** camelCase, nested by feature area (e.g., `texts.action.start`)

### File Organization
```
├── index.html              # Entry point, loads all scripts
├── app.js                  # Root App component + ErrorBoundary
├── components/             # React components (all .js)
│   ├── Navbar.js
│   ├── HomeView.js
│   └── ...
├── utils/                  # Utility modules
│   ├── i18n.js            # Translations (window.TRANSLATIONS)
│   ├── aiHandler.js       # AI analysis logic
│   ├── docxHandler.js     # DOCX parsing & export
│   └── mockData.js        # Demo data
└── trickle/               # Project documentation & rules
    ├── notes/README.md
    └── rules/
```

### Component Structure
```javascript
function ComponentName({ prop1, prop2, texts }) {
    // Destructure all props in signature
    const [state, setState] = React.useState(initialValue);
    
    return (
        <div data-name="component-name" data-file="components/ComponentName.js">
            {/* Component JSX */}
        </div>
    );
}
```

### CSS/Tailwind Conventions
- **Design System:** Zen Minimalism - clean, paper-like aesthetic
- **Colors:**
  - Background: `#F9F9F9` (warm off-white) - use `bg-paper`
  - Text: `#1a1a1a` (soft black) - use `text-main`
  - Accent: `#F35B04` (Hermès Orange) - use `text-accent` / `bg-accent`
- **Typography:**
  - UI text: `font-sans` (Inter)
  - Document text: `font-serif` (Libre Baskerville)
  - Data/labels: `font-mono` (Roboto Mono)
- **Spacing:** Generous whitespace, avoid harsh borders/shadows
- **Animation:** Use provided CSS animations (fade-in, pulse-dot, breathe, scan-line)

### Error Handling
- All async operations wrapped in try/catch
- Console.error for debugging, user-friendly alerts for failures
- ErrorBoundary in app.js catches React render errors
- AI analysis has fallback to empty results on API failure

### Internationalization (i18n)
- All UI strings in `utils/i18n.js` in `window.TRANSLATIONS`
- Support EN and CN languages
- Access via: `const t = window.TRANSLATIONS[language]`
- Pass specific sub-objects to components (e.g., `texts={t.upload}`)

### Data Patterns
- **Risk Categories:** 4 fixed categories - critical, legal, ambiguity, format
- **AI Response Format:** Strict JSON with quote/issue pairs
- **State Machine:** 'home' | 'loading' | 'result' view states
- **File Handling:** Accept only .docx, parse with Mammoth.js

### Animation Guidelines (from trickle/rules/)
- Avoid "snap" transitions - use easing functions
- Synchronize related animations (progress bars + counters finish together)
- Provide 1-1.5s "breathing room" after completion
- Update loading subtitles every 1.5s to show activity

### AI Prompting Rules (from trickle/rules/)
- Always detect input language
- Require AI to output in SAME language as input (not default English)
- Use emphatic enforcement: "MUST be in Chinese if document is Chinese"

### Export Guidelines (from trickle/rules/)
- Use HTML-to-Word Blob technique for DOCX export
- MIME type: `application/msword`
- Include proper XML namespaces (xmlns:o, xmlns:w)
- Save as `.doc` extension for maximum compatibility

### Library Usage (from trickle/rules/)
- docx library: Use v8.0.0+, object-based constructors
- PDF generation: Use html2pdf.js for multi-language support
- CDN URLs: Use jsdelivr or unpkg for reliability

---

## Development Notes

### Key Constraints
1. No npm/node_modules - pure browser-based React
2. Components must be loaded in correct order in index.html
3. All external APIs go through proxy (trickle-app.host)
4. File size limits: Truncate text at 15000 chars for AI calls

### Testing Strategy
- Manual testing with sample DOCX files
- Test both EN and CN language modes
- Verify AI response parsing with various contract formats
- Check DOCX export preserves comments correctly

### Common Pitfalls
- Don't forget `data-name` and `data-file` attributes on root elements
- Always check if `window.saveAs` exists before calling
- Handle cases where viewerData.comments might be undefined
- Ensure ErrorBoundary is NEVER removed from app.js
