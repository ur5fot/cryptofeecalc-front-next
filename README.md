# CryptoFeeCalc Frontend (Next.js)

Crypto fee calculator web application built with Next.js 16, React 19, and TypeScript.

## Tech Stack

- **Framework**: Next.js 16.1.5 (App Router)
- **UI Library**: React 19.2.3
- **Language**: TypeScript 5.x
- **Styling**: TailwindCSS v4
- **Package Manager**: npm

## Features

- Real-time crypto transfer fee estimation
- TRON (TRX) network support
- Bandwidth cost calculation
- Account creation fee estimation
- Modern, responsive UI

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
cryptofeecalc-front-next/
├── app/              # Next.js App Router pages
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles with TailwindCSS
├── components/       # React components (to be added)
├── lib/              # Utilities and API client (to be added)
├── public/           # Static assets
└── types/            # TypeScript types (to be added)
```

## Development

This is a rewrite of the original Nuxt 3 version, migrating to Next.js for:
- Better performance with React Server Components
- Improved developer experience
- Modern tooling and ecosystem
- Easier deployment to Cloudflare Pages

## Branch Structure

- `main` - Production-ready code
- `dev` - Development branch
- `feature/*` - Feature branches

## API Integration

Backend API: [cryptofeecalc-api](https://github.com/ur5fot/cryptofeecalc-api)

## License

MIT
