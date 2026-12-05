# Cawn Leather — Full-Stack B2B Manufacturing & Private-Label Platform

A dual-interface B2B wholesale, private-label, and custom leather manufacturing platform built for **Cawn Leather** (Kanpur, India). Re-engineered from a single-page static HTML site into a scalable full-stack Next.js 16 application supporting international wholesale discovery, prototype sample ordering, bulk Request-for-Quotation (RFQ) workflows, and real-time factory operations.

---

## Key Features

### Public Storefront & B2B Buyer Portal
* **URL-Synced B2B Catalog (`/products`):** Server-rendered product filtering by collection, sample price range, and sort order (`searchParams`), paired with a customization quick-view modal for leather grade (`Full-Grain`, `Top-Grain`, `Nubuck/Suede`) and branding method (`Blind Deboss`, `Gold Foil`).
* **Dual-Mode Sample & Bulk RFQ Cart:** Persistent Zustand cart drawer (`localStorage`) allowing buyers to switch seamlessly between ordering single-unit prototype samples and submitting tiered bulk manufacturing quotes.
* **Interactive Embossing & Foil Studio:** Real-time brass die-stamping previewer combining procedural SVG leather grain textures with live typography across multiple hide dyes.
* **10 MB Tech-Pack Dropzone (`/contact`):** Multipart upload pipeline supporting `PDF`, `AI`, `PSD`, `ZIP`, and high-resolution reference images stored in S3-compatible object storage (Supabase Storage / Cloudflare R2).
* **6-Stage Order Fulfillment Tracker (`/portal`):** Authenticated buyer dashboard tracking orders from `01_REQUIREMENTS` through `03_SAMPLING` and `05_QUALITY_CHECK` to `06_DISPATCH`, with automatic guest-to-partner order history claiming upon registration.

### Role-Protected Admin Command Center (`/admin`)
* **Visual Sales & Catalog Velocity Analytics:** Interactive Recharts dashboards tracking date-wise enquiry volume alongside **Fresh vs. Stale** comparisons for catalog SKUs and uncontacted leads.
* **Catalog CRUD & Partner Vetting:** Create, toggle visibility, or delete catalog silhouettes, and evaluate/promote B2B buyers (`UNVERIFIED_BUYER` → `VERIFIED_PARTNER`).
* **6-Stage Production Pipeline Management:** Advance incoming RFQs and sample requests across manufacturing stages while stamping follow-up timestamps.
* **On-Demand Live CMS:** Update the storefront announcement banner, footer links, and WhatsApp/email contact details with instant static cache invalidation (`revalidateTag`).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | Next.js 16 (App Router, Cache Components, Server Actions), React, TypeScript |
| **Styling & UI** | Tailwind CSS v4 (`@theme`), `next-themes` (Alabaster Light & Onyx Dark), `shadcn/ui` (Base UI) |
| **Motion & Visualization** | GSAP (`ScrollTrigger`, SVG clip-path animations), Recharts |
| **Database & ORM** | PostgreSQL 17, Drizzle ORM (`pgEnum`, `jsonb`), Drizzle Kit |
| **State & Validation** | Zustand (`persist`), Zod |
| **Auth & Storage** | `jose` (JWT), `bcryptjs`, `httpOnly` Cookies, S3-Compatible Storage (`@aws-sdk/client-s3`) |
| **Infrastructure** | Docker Compose (local dev), Vercel + Supabase (production) |

---

## Architecture Overview

```text
src/
├── actions/          # Zod-validated Server Actions (auth, cart RFQs, enquiries, admin CRUD/CMS)
├── app/
│   ├── (public)/     # Storefront routes (/, /products, /private-label, /leather-quality, /process, /about, /faq, /contact)
│   ├── (auth)/       # Split-screen B2B login & partner registration (/login, /signup)
│   ├── (buyer)/      # Authenticated 6-stage order tracker (/portal)
│   ├── (admin)/      # RBAC-protected Admin Console (/admin/analytics, /products, /orders, /users, /cms)
│   └── api/upload/   # 10 MB multipart tech-pack upload handler
├── components/
│   ├── admin/        # Recharts analytics, CRUD tables, order pipeline, CMS editor
│   ├── motion/       # GSAP scroll-driven stitch timeline, Kanpur export map, emboss studio
│   ├── public/       # Dynamic header/footer, announcement banner, FAQ search, contact form
│   ├── shop/         # URL-synced category sidebar, product cards, dual-mode cart drawer
│   └── ui/           # Base UI / shadcn primitives
├── db/               # Drizzle schema, connection pool singleton, catalog & admin seeders
├── lib/              # JWT session & RBAC guards, cached Data Access Layer queries
└── store/            # Zustand persistent cart state
```

## Local Development Setup

- Clone & Install Dependencies

```
git clone [https://github.com/shaadcodes/cawn-leather.git](https://github.com/shaadcodes/cawn-leather.git)
cd cawn-leather
npm install
```
- Start Local PostgreSQL (Docker)

```
docker compose up -d
```

- Configure Environment Variables

```
AUTH_SECRET="replace-with-a-32-character-random-secret"
DIRECT_URL="postgres://cawn_admin:local_dev_password@127.0.0.1:5432/cawnleather"
DATABASE_URL="postgres://cawn_admin:local_dev_password@127.0.0.1:5432/cawnleather"

# S3-Compatible Object Storage (Supabase Storage or Cloudflare R2)
S3_ENDPOINT="https://<your-project>.supabase.co/storage/v1/s3"
S3_REGION="ap-northeast-1"
S3_ACCESS_KEY_ID="your-s3-access-key-id"
S3_SECRET_ACCESS_KEY="your-s3-secret-access-key"
S3_BUCKET_NAME="cawnleather-uploads"
```

- Push Schema & Seed Database

```
npx drizzle-kit push
npm run db:seed
npx tsx src/db/seed-admin.ts
```

- Run the Development Server

```
npm run dev
```

- Storefront: http://localhost:3000

- Admin Console: http://localhost:3000/admin (admin@cawnleather.com / Admin@Cawn2026)