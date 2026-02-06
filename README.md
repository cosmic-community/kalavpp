# Kalavpp

![Kalavpp Platform](https://imgix.cosmicjs.com/fce2a400-034e-11f1-a2df-291d40c8fca1-photo-1513364776144-60967b0f800f-1770377321490.jpg?w=1200&h=300&fit=crop&auto=format,compress)

Kalavpp is a production-ready ArtCommerce & Creative Services marketplace built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Browse original artwork, digital downloads, and merchandise from independent artists. Book commissions, workshops, and professional creative services — all managed through Cosmic CMS.

## Features

- 🖼️ **Product Catalog** — Physical art, digital art, and merchandise with category filtering
- 🛎️ **Creative Services** — Commissions, education, and professional services with booking flows
- 👤 **Artist Profiles** — Vendor pages with bio, specialties, avatar, and portfolio links
- 🛒 **Shopping Cart** — Add to cart, quantity management, and checkout flow
- 📦 **Order Tracking** — Order status with payment and shipping details
- 📄 **CMS Pages** — About, FAQ, and custom pages from Cosmic markdown
- 🏪 **Dynamic Settings** — Site name, logo, social links, and footer managed in Cosmic
- 📱 **Fully Responsive** — Mobile-first design with Tailwind CSS
- ⚡ **Server-Side Rendering** — Next.js 16 App Router with server components

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6985cf76c8c4b2550dcd13c6&clone_repository=6985d451c8c4b2550dcd17c9)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Build a production-ready ArtCommerce & Creative Services web platform named "Kalavpp".
>
> Tech stack: React.js (Vite) + Tailwind, Node.js + Express (API-first), Supabase (PostgreSQL, Auth, Storage).
> Architecture: Modular, scalable, Flutter-compatible REST APIs.
>
> Features:
> - E-commerce: physical art, merchandise, digital art (instant download)
> - Creative services: commissions, professional services, education bookings
> - Cart, checkout, orders, invoices, downloads
>
> Roles (RBAC):
> - Admin, Vendor/Artist, Customer/Learner
>
> Dashboards:
> - Admin: analytics, users, vendors, products, commissions
> - Vendor: listings, orders, digital uploads
>
> Security:
> - Secure auth, RBAC, XSS/SQL protection, responsive & optimized UI
>
> Output:
> - Full folder structure, Supabase SQL schema, APIs, dashboards, .env, README"

### Code Generation Prompt

> "Build a production-ready, industry-grade ArtCommerce & Creative Services web platform named 'Kalavpp' with e-commerce features for physical art, digital art, and merchandise; creative services including commissions, professional services, and educational workshops; user roles (Admin, Vendor/Artist, Customer); shopping cart and checkout; admin and vendor dashboards; secure authentication; and responsive, optimized UI."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [Cosmic](https://www.cosmicjs.com) — Headless CMS ([docs](https://www.cosmicjs.com/docs))
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript
- [react-markdown](https://github.com/remarkjs/react-markdown) — Markdown rendering

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (v1.0+) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with the Kalavpp content model

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd kalavpp

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Cosmic credentials

# Run development server
bun dev
```

### Environment Variables

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

```typescript
import { createBucketClient } from '@cosmicjs/sdk'

const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Fetch products with category and vendor relationships
const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single service by slug
const { object: service } = await cosmic.objects
  .findOne({ type: 'services', slug: 'custom-digital-portrait-commission' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses 7 Cosmic object types:

| Object Type | Description |
|---|---|
| **Site Settings** | Site name, tagline, logo, social links, footer (singleton) |
| **Product Categories** | Original Art, Digital Art, Merchandise with images and emoji icons |
| **Products** | Physical art, digital art, merchandise with pricing, vendor, and gallery |
| **Services** | Commissions, workshops, professional services with booking instructions |
| **Vendors** | Artist profiles with bio, avatar, specialties, and commission rates |
| **Orders** | Order tracking with items, totals, status, and shipping |
| **Pages** | CMS-managed pages (About, FAQ) with markdown content |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Add environment variables (COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY)
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import in [Netlify](https://netlify.com)
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add environment variables
6. Deploy

<!-- README_END -->