# Braintico

A full-stack MCQ practice and mock-test platform. MERN stack (MongoDB, Express, React, Node) with TypeScript on both client and server.

This is the **MVP build** — see the marketing spec in the original prompt for the full long-term vision (premium tier, full landing page sections, dark mode, etc.), which is intentionally deferred to a later phase.

## Stack

- **Client**: Vite + React + TypeScript, Tailwind CSS v4, React Router, Framer Motion, React Hook Form, Recharts, Axios
- **Server**: Node + Express (TypeScript, ESM), MongoDB + Mongoose, JWT auth, Multer + xlsx for Excel ingestion

## Project structure

```
client/   Vite React app
server/   Express API
```

## Setup

### 1. Server

```
cd server
cp .env.example .env   # fill in MONGODB_URI and JWT_SECRET
npm install
npm run dev             # http://localhost:5000
```

### 2. Client

```
cd client
cp .env.example .env    # defaults to http://localhost:5000/api
npm install
npm run dev              # http://localhost:5173
```

### 3. Create an admin user

Register a normal account through the app, then manually set that user's `role` field to `"admin"` in MongoDB (e.g. via `mongosh` or Compass) to unlock the `/admin` dashboard.

## Branding & Logo

The application uses a centralized Logo component that can be configured with your own logo image:

### Client (Website)
Add your logo URL to `client/.env`:
```
VITE_LOGO_URL=https://yourdomain.com/path-to-your-logo.png
```

### Server (Email Templates)
Add your logo URL to `server/.env`:
```
LOGO_URL=https://yourdomain.com/path-to-your-logo.png
```

**Logo Requirements:**
- Must be publicly accessible URL (not behind authentication)
- Recommended: PNG with transparent background
- Recommended dimensions: 300-400px width
- If not set, defaults to a gradient "Q" logo with "Braintico" text

**Where the logo appears:**
- Website: Navbar, Footer, Admin Sidebar
- Emails: OTP verification emails, Premium request notifications

## Excel upload format

The admin "Upload Excel" screen (per question group) expects a sheet with these column headers (case-insensitive):

| Topic | Difficulty Level | Question Text | Answer Choice 1 | Answer Choice 2 | Answer Choice 3 | Answer Choice 4 | Correct Answer | Explanation (optional) |
|---|---|---|---|---|---|---|---|---|

`Correct Answer` accepts values like `Choice 2`, `2`, or `B`. Rows missing a question, a choice, or a resolvable correct answer are skipped and reported back in the upload summary instead of failing the whole import.

## Known limitation

The `xlsx` (SheetJS) npm package has an unpatched prototype-pollution/ReDoS advisory. Upload is restricted to admin accounts, capped at 5MB and 2000 rows as mitigation. Avoid uploading files from untrusted sources.
