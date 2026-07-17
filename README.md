# R-Rentals EU — Multi-Regional Equipment Rental

A modern, multi-regional equipment rental website for R-Rentals EU, built with [Next.js](https://nextjs.org) and powered by [Cosmic](https://www.cosmicjs.com). Supports multiple regions (France, Germany, UK, Netherlands) with language switching, EU cookie consent, product comparison, solutions, case studies, and more.

## Features

- 🌍 **Multi-regional support** — France (FR/EN), Germany (DE/EN), UK (EN), Netherlands (NL/EN/FR) with a region selector & language switching
- 🍪 **EU Cookie Consent** — GDPR-friendly cookie banner with settings link
- ⚙️ **Products** — Category filters, search, product cards, Quick View, multi-select & compare
- 🔍 **Compare Page** — Side-by-side comparison of selected products
- 💡 **Solutions** — Geothermal, Emergency Response, Construction Site, Agriculture Irrigation, Petroleum Market
- 📁 **Case Studies** — Filters, categories, pagination and rich detail pages with timelines
- 🛡️ **Safety & Responsibility** — Values, training, metrics, performance & safety equipment
- 🏢 **About** — Company overview, branch locations, statistics & awards
- 📞 **Contact** — Full contact form with regional brochure option for Netherlands
- 📱 **Fully responsive** — Beautiful modern design across all devices

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a59b7e3bac0261361d6580f&clone_repository=6a59b9f4bac0261361d65877)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Build a multi-regional equipment rental website for R-Rentals EU.
>
> Regions & Languages
> - France (FR/EN)
> - Germany (DE/EN)
> - UK (EN)
> - Netherlands (NL/EN/FR)
>
> Requirements
> - Region selector with language switching
> - EU cookie consent
> - Responsive design
>
> Global Header
> - Logo
> - Navigation: About, Solutions, Products, Case Studies, Safety & Responsibility, Career, Contact
> - Region selector
> - Search
> - Contact phone
> - Request Quote CTA
>
> Homepage
> - Hero banner with CTA
> - What's New equipment section (cards, Quick View, More Details, Select Equipment)
> - Featured sections: Solutions, Products, Case Studies
>
> About
> - Company overview
> - Branch locations
> - Business statistics
> - Awards & recognitions
>
> Solutions
> Create pages for:
> - Geothermal
> - Emergency Response
> - Construction Site
> - Agriculture Irrigation
> - Petroleum Market
>
> Each solution page should include:
> - Images
> - Description
> - Related Products
> - Related Case Studies
> - Industries Served
>
> Products
>
> Categories:
> - Pumps
> - Tanks
> - Drainage Systems
> - Spill Containment
> - Filtration Units
> - Safety Equipment
> - Instrumentation
>
> Features:
> - Search
> - Category filters
> - Product cards
> - Quick View
> - Multi-select products
> - Compare products
>
> Product Detail:
> - Gallery
> - Description
> - Specifications
> - Features
> - FAQs
> - Related Products
> - Safety Products
> - Related Case Studies
> - Compare CTA
> - Request Quote CTA
>
> Compare Page
> - Side-by-side comparison of selected products.
>
> Case Studies
> - List with categories, filters and pagination.
> - Detail page with timeline, gallery, related products, related solutions and related case studies.
>
> Safety & Responsibility
> Include:
> - Overview
> - Safety values
> - Training
> - Metrics
> - Performance
> - Safety equipment
> - Related case studies
>
> Career
> - Redirect users to Join.com.
>
> Contact
> Include a form with:
> - First Name*
> - Last Name*
> - Email*
> - Phone*
> - Company
> - Job Site City/State
> - Zip Code
> - Subject
> - Message*
> - Newsletter Opt-in
>
> Display business hours.
>
> Regional behavior:
> - France, Germany, UK: Contact form
> - Netherlands: Contact form + Brochure option
>
> Footer
> - Navigation links
> - Download Center (Brochure, Guides, Case Studies)
> - Social links
> - Back to Top
> - Cookie settings link"

### Code Generation Prompt

> Build a Next.js application for a website called "Build multi-regional equipment". Build a multi-regional equipment rental website for R-Rentals EU with region selector, language switching, EU cookie consent, products with compare, solutions, case studies, safety & responsibility, about, and contact.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing the required object types

### Installation

```bash
bun install
```

Set your environment variables (these are auto-provided in the Cosmic dashboard):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

Run the development server:

```bash
bun run dev
```

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all products with connected objects resolved
const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single solution
const { object: solution } = await cosmic.objects
  .findOne({ type: 'solutions', slug })
  .depth(1)
```

## Cosmic CMS Integration

This app reads from the following object types in your Cosmic bucket: `regions`, `products`, `solutions`, `case-studies`, `company-info`, `safety-responsibility`, `homepage`, and `site-settings`. All content is fetched server-side using the Cosmic SDK. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel** — Recommended for Next.js. Import the repo and add your environment variables.
- **Netlify** — Supported via the Next.js runtime.

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform's dashboard.
<!-- README_END -->