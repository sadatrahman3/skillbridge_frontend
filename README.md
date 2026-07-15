# SkillBridge Frontend

Next.js 14+ frontend for the SkillBridge service marketplace.

## Live Demo

The frontend is designed to be deployed to Vercel. Connect your GitHub repository to Vercel and set the environment variables below.

**Frontend Repo:** https://github.com/sadatrahman3/skillbridge_frontend

**Backend Repo:** https://github.com/sadatrahman3/skillbridge_backend

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- Recharts
- Lucide React

## Requirements

- Node.js 18.x or 20.x LTS (the production build is validated on these versions)
- npm

## Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

For production, point this to your deployed backend URL, for example:

```env
NEXT_PUBLIC_API_URL=https://api.skillbridge.example.com
```

## Scripts

```bash
npm install
npm run dev          # Start development server on http://localhost:3000
npm run build        # Build for production
npm run start        # Start production server
```

## Demo Credentials

Use these credentials on the login page or the demo login buttons:

- **User:** `user@skillbridge.com` / `User123!`
- **Admin:** `admin@skillbridge.com` / `Admin123!`

> **Note:** These accounts are created when you run the backend seed script (`npm run seed` in the backend project).

## Pages

- `/` — Home/landing page with hero, features, categories, statistics, testimonials, FAQ, and CTA
- `/items` — Explore services with search, filters, sorting, and pagination
- `/items/[id]` — Service details page
- `/items/add` — Add a new service (protected)
- `/items/manage` — Manage your services (protected)
- `/login` — Sign in
- `/register` — Create account
- `/about`, `/blog`, `/contact`, `/help`, `/privacy`, `/terms` — Additional pages

## Deployment Notes

This project uses Next.js with the App Router and Tailwind CSS v4. If you encounter a build error on an unsupported Node.js version, please switch to Node.js 18 or 20 LTS before running `npm run build`.

## License

MIT
