# Doctor Desk

A responsive showcase website for Doctor Desk, a WhatsApp assistant that helps independent clinics manage appointment requests and everyday patient questions.

## Features

- Interactive WhatsApp booking demo
- Responsive layouts for mobile, tablet, and desktop
- Mobile navigation with accessible menu controls
- Clinic information, booking flow, FAQ, contact form, and privacy policy
- Self-hosted Inter fonts and no remote font requests
- Static experience with no database or server-side application routes
- Reduced-motion support and keyboard-visible focus states

## Tech stack

- React 19 and TypeScript
- TanStack Router and TanStack Start
- Vite
- Tailwind CSS v4
- Radix UI and Lucide icons
- Vitest and Testing Library

## Development

Use Node.js 20.19+ or 22.12+ and npm.

```sh
git clone <repository-url>
cd screenshot-perfect
npm install
npm run dev
```

Vite will print the local development URL, usually `http://localhost:5173`.

## Scripts

```sh
npm run dev        # Start the development server
npm run build      # Create a production build
npm run preview    # Preview the production build
npm run test       # Run unit tests once
npm run lint       # Check ESLint rules
npm run format     # Format project files with Prettier
```

## Project structure

- `src/routes/` — site pages and TanStack route configuration
- `src/components/` — shared navigation, footer, chat demo, and contact form
- `src/lib/` — contact configuration and shared utilities
- `src/styles.css` — Tailwind setup, design tokens, fonts, and global styles
- `public/` — static images, fonts, and icons

## Contact form

The contact form in `src/lib/contact.ts` uses an external JSON endpoint supplied by the project owner. It does not create an in-project API route. If no endpoint is configured, it opens the visitor's email application.

Keep secrets and Lovable-managed configuration outside browser code and source files.

## Deployment

Run `npm run build`, then deploy the generated output with your hosting provider or through the Lovable-connected project workflow. Pushes to the connected branch synchronize with Lovable; avoid rewriting existing published history.

## License

No license has been declared. Contact the repository owner before reuse or redistribution.
