# Sarveshwaran M — Creative Technologist Portfolio

Editorial portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router, Three.js, and EmailJS.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build and run linting:

```bash
npm run build
npm run lint
npm run preview
```

## Replacing Placeholder Assets

All images and certificates currently point to neutral editorial SVG placeholders inside `public/assets/`.

1. Save your real photography, hardware shots, UI screenshots, and certificates into the folders under `public/assets/`:
   - `public/assets/profile/`
   - `public/assets/falconz/`
   - `public/assets/campuspass/`
   - `public/assets/floatchat/`
   - `public/assets/dustrix/`
   - `public/assets/ground-control/`
   - `public/assets/plant-health/`
   - `public/assets/statusguard/`
   - `public/assets/achievements/`
   - `public/assets/leadership/`
2. Update the corresponding `src` path and set `isPlaceholder: false` in `src/config/assets.ts`.

## Configuring Contact Links & EmailJS

1. **Email & Social Profiles:** Update `SITE_CONFIG.socialLinks` in `src/config/site.ts` with your real email (`mailto:...`), LinkedIn, GitHub, and additional profile URLs, and change `isConfigured: true`.
2. **EmailJS Contact Form:** Copy `.env.example` to `.env` and fill in:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

   Your EmailJS template should accept `from_name`, `from_email`, `subject`, `message`, and `to_name`. Until these values are configured, the form validates inputs locally and offers a copyable formatted inquiry instead of simulating a sent message.
