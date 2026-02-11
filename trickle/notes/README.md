# Contract Review App (MetaLaw)

A minimalist, high-end contract review application focusing on typography and distraction-free reading.

## Branding Update
- **Name**: MetaLaw (EN) / 秘塔合同风险审查 (CN)
- **Features**: Multilingual Support, AI Analysis, Account Login (Mock)

## Design Philosophy

- **Vibe**: Zen Minimalism, "Floating" UI.
- **Background**: #F9F9F9 (Warm off-white)
- **Text**: #1a1a1a (Soft black)
- **Accent**: #F35B04 (Hermès Orange) - Used sparingly for AI interactions.
- **Font**: Inter (UI), Libre Baskerville (Document), Roboto Mono (Data).

## Key Components

1.  **HomeView**: The main landing experience.
    *   **Hero Upload Zone**: A paper-like container for dropping files.
    *   **Control Bar**: A frosted glass floating bar for setting Stance (Client/Neutral/Provider) and Context.
    *   **Action Button**: A dark, physical-feeling button to start the review.
2.  **ProcessingGrid**: A dynamic "Intelligence Grid" visualization of the analysis process.
    *   **Data Stream**: Animated odometer-style counters.
    *   **Feedback**: Pulse effects and colored glows for different risk categories.
    *   **Physics**: Asymptotic creep (waiting) -> Sprint (completion).
3.  **Navbar**: Contains MetaLaw branding, language toggle, and login button.

## Maintenance Rules

1.  **Update README**: Whenever significant architectural changes or new design patterns are introduced, update this file.
2.  **Minimalism**: Maintain the "Zen" aesthetic. Avoid adding unnecessary borders, harsh shadows, or clutter.
3.  **Colors**: Strictly adhere to the defined palette in `index.html` CSS variables.
4.  **I18n**: All UI strings must be in `utils/i18n.js`.