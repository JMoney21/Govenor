# Jamie Vaughn for Governor

Source snapshot of the navy West Virginia campaign site. The hosted site is managed separately. Commits here do not update that deployment.

## Local checks

Use Node.js 24. No dependencies are required. Run `npm test` to build the Worker, check the client script, and exercise form submissions in an in-memory SQLite database.

## Editing and deployment

Edit `public/index.html` for page content and layout. The artwork comes from `public/art.webp`. The handler in `worker.js` serves both files and handles the signup forms.

Run `npm run build` to generate `dist/index.mjs`. Deploy that module to a compatible Worker runtime with a D1 database bound as `DB`. The submissions table is created on the first valid request. Static hosting alone cannot process signups.

Donation and social destinations are placeholders. Email delivery is not configured. Keep credentials and real form submissions outside this repository.
