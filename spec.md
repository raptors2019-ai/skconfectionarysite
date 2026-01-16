# SK Confectionery Website Rebuild - Project Specification

## Overview

Rebuild the existing Wix-based SK Confectionery website as a modern Next.js application with full e-commerce capabilities, CMS functionality, and Stripe payment integration.

**Source Site:** https://www.skconfectionery.ca/

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14+** | React framework with App Router |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Styling |
| **ShadCN/UI** | Component library |
| **Stripe** | Payment processing |
| **Convex** | Backend database, real-time sync, file storage |
| **Vercel** | Hosting & deployment |

---

## Business Information

- **Business Name:** SK Confectionery
- **Owner:** Sahajbir Kaur (Lead Cake Designer)
- **Address:** 2120 North Park Dr. Unit #13, Brampton, Ontario
- **Phone:** (416) 262-2661
- **Email:** info@skconfectionery.ca
- **WhatsApp:** (416) 262-2661

### Business Hours
| Day | Hours |
|-----|-------|
| Tuesday - Wednesday | 12pm - 7pm |
| Thursday - Friday | 12pm - 8pm |
| Saturday | 11am - 7pm |
| Sunday | 11am - 5pm |
| Monday | Closed |

### Social Media
- TikTok: [@skconfectionery](http://tiktok.com/@skconfectionery)
- Instagram: [@skconfectionery](https://instagram.com/skconfectionery)
- YouTube: [SK Confectionery Channel](https://www.youtube.com/channel/UCNjFXHIMHL7LyKDIXIlzeQQ)

---

## Site Architecture

### Pages to Build

```
/                       # Home
/about-us               # About Us
/contact                # Contact & Inquiry Form
/shop                   # E-commerce Shop (full checkout)
/cakes
  /wedding-cakes        # Wedding Cakes Gallery
  /celebration-cakes    # Celebration Cakes Gallery
  /flavours             # Cake Flavours
  /pricing              # Pricing Guide
/desserts
  /menu                 # Desserts Menu
  /packages             # Dessert Packages
/admin                  # Admin Dashboard (protected)
```

### Navigation Structure

```
HOME
CAKES (dropdown)
  ├── WEDDING
  ├── CELEBRATION
  ├── FLAVOURS
  └── PRICING
DESSERTS (dropdown)
  ├── MENU
  └── PACKAGES
CONTACT
SHOP
```

---

## Features

### 1. Public Website

#### Home Page
- Hero section with bakery imagery
- Featured services grid (Shop Online, Wedding Cakes, Custom Cakes, Desserts Table)
- About section with lead cake designer intro
- Call-to-action buttons

#### Gallery Pages (Wedding, Celebration, Desserts)
- Masonry or grid image gallery
- Lightbox/modal for full-size image viewing
- Images loaded from Supabase Storage

#### Pricing Page
- Pricing tiers displayed clearly
- Single tier, two tiers, multiple tiers pricing
- Faux tiers information
- Slab cakes pricing
- Note about custom quotes

#### Flavours Page
- List of available cake flavours
- Categorized by type (classic, premium, etc.)

### 2. E-Commerce (Shop)

#### Product Features
- Product listing with images, descriptions, prices
- Product detail pages
- Size/variant selection
- Add to cart functionality
- Shopping cart with quantity management

#### Checkout (Stripe Integration)
- Cart review
- Customer information collection
- Shipping/pickup options
- Stripe payment processing
- Order confirmation emails

#### Product Types
- Ready-to-order cakes
- Cake decorating classes
- Other bakery items

### 3. Order Inquiry Form (Contact Page)

#### Form Fields
| Field | Type | Required |
|-------|------|----------|
| Full Name | Text | Yes |
| Email | Email | Yes |
| Event Date | Date Picker | Yes |
| Phone | Tel | No |
| How did you hear about us? | Dropdown | Yes |
| Select a Service | Dropdown | Yes |
| Message/Details | Textarea | Yes |
| File Upload | File (Max 15MB) | No |
| Newsletter Subscription | Checkbox | No |
| Terms Agreement | Checkbox | Yes |

#### Service Options (Dropdown)
- Wedding Cake
- Celebration Cake
- Dessert Table
- Other

#### "How did you hear about us?" Options
- Instagram
- TikTok
- Google
- Word of Mouth
- Other

### 4. Admin Dashboard (CMS)

#### Authentication
- No authentication for v1 (simple admin panel)
- Admin routes at `/admin/*` (can add auth later if needed)

#### Content Management
- **Products:** CRUD operations for shop items
- **Gallery Images:** Upload/manage gallery images per category
- **Pricing:** Edit pricing information
- **Flavours:** Manage flavour list
- **Pages:** Edit page content (About, etc.)

#### Order Management
- View incoming orders
- Update order status
- View inquiry form submissions
- Export order data

---

## Database Schema (Convex)

Convex uses TypeScript schemas defined in `convex/schema.ts`. The schema is type-safe and provides automatic TypeScript types for queries and mutations.

### Schema Definition

```typescript
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Products for shop
  products: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    price: v.number(),
    category: v.optional(v.string()),
    images: v.array(v.string()), // array of storage IDs
    variants: v.optional(v.array(v.object({
      name: v.string(),
      price: v.number(),
    }))),
    available: v.boolean(),
  }).index("by_category", ["category"]),

  // Gallery images
  galleryImages: defineTable({
    category: v.string(), // 'wedding', 'celebration', 'desserts'
    storageId: v.string(), // Convex file storage ID
    url: v.string(), // Public URL
    altText: v.optional(v.string()),
    sortOrder: v.number(),
  }).index("by_category", ["category"]),

  // Orders from shop
  orders: defineTable({
    stripeSessionId: v.optional(v.string()),
    customerEmail: v.string(),
    customerName: v.optional(v.string()),
    customerPhone: v.optional(v.string()),
    items: v.array(v.object({
      productId: v.id("products"),
      name: v.string(),
      price: v.number(),
      quantity: v.number(),
      variant: v.optional(v.string()),
    })),
    total: v.number(),
    status: v.string(), // 'pending', 'confirmed', 'completed', 'cancelled'
    shippingAddress: v.optional(v.object({
      street: v.string(),
      city: v.string(),
      province: v.string(),
      postalCode: v.string(),
    })),
    notes: v.optional(v.string()),
  }).index("by_status", ["status"])
    .index("by_email", ["customerEmail"]),

  // Inquiry form submissions
  inquiries: defineTable({
    fullName: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    eventDate: v.optional(v.string()), // ISO date string
    serviceType: v.optional(v.string()),
    heardFrom: v.optional(v.string()),
    message: v.optional(v.string()),
    fileStorageId: v.optional(v.string()),
    newsletterOptIn: v.boolean(),
    status: v.string(), // 'new', 'contacted', 'quoted', 'booked'
  }).index("by_status", ["status"]),

  // Pricing data (editable from admin)
  pricing: defineTable({
    category: v.string(),
    name: v.string(),
    servings: v.optional(v.string()),
    price: v.number(),
    description: v.optional(v.string()),
    sortOrder: v.number(),
  }).index("by_category", ["category"]),

  // Flavours
  flavours: defineTable({
    name: v.string(),
    category: v.optional(v.string()), // 'classic', 'premium', 'seasonal'
    description: v.optional(v.string()),
    available: v.boolean(),
    sortOrder: v.number(),
  }).index("by_category", ["category"]),

  // Site settings
  siteSettings: defineTable({
    key: v.string(),
    value: v.any(),
  }).index("by_key", ["key"]),
});
```

### Convex Functions Structure

```
convex/
├── schema.ts           # Database schema
├── products.ts         # Product queries & mutations
├── gallery.ts          # Gallery queries & mutations
├── orders.ts           # Order management
├── inquiries.ts        # Inquiry form handling
├── pricing.ts          # Pricing CRUD
├── flavours.ts         # Flavours CRUD
├── settings.ts         # Site settings
├── stripe.ts           # Stripe webhook actions
└── http.ts             # HTTP endpoints for webhooks
```

### File Storage

Convex provides built-in file storage. Files are stored using storage IDs and can be served via generated URLs.

```typescript
// Upload flow
const uploadUrl = await generateUploadUrl();
// Client uploads to this URL
const storageId = await storeFile(uploadUrl, file);
const publicUrl = await getUrl(storageId);
```

**Storage Organization (by convention in records):**
- Gallery images: `galleryImages` table with `storageId` field
- Product images: `products` table with `images` array of storage IDs
- Inquiry attachments: `inquiries` table with `fileStorageId` field
- Assets: `siteSettings` table or dedicated assets handling

---

## Scraping Requirements

### Content to Extract

| Page | Content Type |
|------|-------------|
| `/` | Hero images (~16 collage images), about text, featured service images |
| `/wedding-cakes` | All gallery images (~12+ images) |
| `/celebration-cakes` | All gallery images |
| `/desserts` | All gallery images, menu items |
| `/dessert-packages` | Package descriptions, images |
| `/pricing` | All pricing data (tiers, servings, prices) |
| `/flavours` | Flavour list with categories |
| `/about-us` | About text, owner photo |
| `/shop` | Product data, images (Wix Stores - may need manual) |

### Scraping Approach

The source site is built on Wix with dynamic content loading. Here's how we'll handle it:

#### Method: Playwright Browser Automation

```
1. Navigate to each page
2. Wait for dynamic content to load (galleries, images)
3. Extract image URLs from loaded DOM
4. Download images to local /scraped folder
5. Upload to Convex file storage
6. Store storage IDs and URLs in database
```

#### Image Extraction Process

**For Gallery Pages (wedding-cakes, celebration-cakes, desserts):**
- Use Playwright to load the page fully
- Click through gallery/lightbox to reveal all images
- Extract `src` attributes from `<img>` elements
- Images are hosted on Wix CDN: `static.wixstatic.com`
- Download at highest resolution available

**For Homepage Hero Collage:**
- Extract all images from the masonry grid
- Preserve aspect ratios for recreating layout

**For Shop Products:**
- Wix Stores may have API limitations
- May need manual product entry or export from Wix dashboard
- Client can export product catalog from Wix if available

#### Image Storage Structure (Convex)

Convex uses a flat file storage with IDs. Organization is handled via the database records:

```
Convex File Storage (flat, organized by table references):
├── galleryImages table → storageId references
│   ├── category: "wedding" → [storageId1, storageId2, ...]
│   ├── category: "celebration" → [storageId3, storageId4, ...]
│   └── category: "desserts" → [storageId5, storageId6, ...]
├── products table → images array of storageIds
└── inquiries table → fileStorageId (customer uploads)
```

#### Scraping Script Workflow

```typescript
// Pseudocode for scraping process
async function scrapeGalleryPage(url: string, category: string) {
  // 1. Navigate with Playwright
  await page.goto(url);
  await page.waitForSelector('[role="img"], img');

  // 2. Extract all image URLs
  const images = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('img'))
      .map(img => img.src)
      .filter(src => src.includes('wixstatic.com'));
  });

  // 3. Download each image
  for (const [index, imageUrl] of images.entries()) {
    const buffer = await downloadImage(imageUrl);

    // 4. Upload to Convex storage
    const uploadUrl = await convex.mutation(api.files.generateUploadUrl);
    const response = await fetch(uploadUrl, {
      method: "POST",
      body: buffer,
    });
    const { storageId } = await response.json();

    // 5. Get public URL and save to database
    const url = await convex.query(api.files.getUrl, { storageId });
    await convex.mutation(api.gallery.create, {
      category,
      storageId,
      url,
      altText: extractAltText(imageUrl),
      sortOrder: index,
    });
  }
}
```

#### Data to Seed

After scraping, populate database with:
- Gallery images with category tags
- Pricing data (extracted from /pricing page)
- Flavour list
- About page content
- Business hours and contact info

---

## Stripe Integration

### Features Needed
- Stripe Checkout Sessions
- Product/Price objects in Stripe
- Webhook handling for order confirmation
- Payment success/cancel pages

### Webhook Events
- `checkout.session.completed` - Create order record
- `payment_intent.succeeded` - Update order status

---

## Environment Variables

```env
# Convex
CONVEX_DEPLOYMENT=
NEXT_PUBLIC_CONVEX_URL=

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

# Site
NEXT_PUBLIC_SITE_URL=

# Email (optional - for notifications)
RESEND_API_KEY=
```

---

## Design Requirements

### Brand Colors (Extracted from Source)

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Rose/Accent** | `#E78F8E` | rgb(231, 143, 142) | Links, buttons, accents, top banner |
| **Dark Brown** | `#292325` | rgb(41, 35, 37) | Headings, primary text |
| **Charcoal** | `#332F30` | rgb(51, 47, 48) | Body text, secondary text |
| **Blush Cream** | `#F7E9E4` | rgb(247, 233, 228) | Section backgrounds |
| **Light Blush** | `#FFEDEF` | rgb(255, 237, 239) | Subtle highlights |
| **Off White** | `#F7F7F7` | rgb(247, 247, 247) | Card backgrounds |
| **White** | `#FFFFFF` | rgb(255, 255, 255) | Primary background |

#### Tailwind Config Colors
```js
colors: {
  rose: {
    DEFAULT: '#E78F8E',
    light: '#FFEDEF',
  },
  brown: {
    DEFAULT: '#292325',
    light: '#332F30',
  },
  cream: {
    DEFAULT: '#F7E9E4',
    light: '#F7F7F7',
  },
}
```

### Typography
- **Headings:** Elegant serif or script font (similar to source)
- **Body:** Clean sans-serif for readability
- **Accent:** Script/cursive for special callouts
- Clear hierarchy for headings
- Readable body text

### Style Notes
- Clean, modern, elegant aesthetic matching source
- Soft, feminine color palette (rose/cream/white)
- High-quality food photography focus
- Masonry-style hero image collage on homepage
- Mobile-first responsive design
- Smooth animations/transitions
- Rounded corners on cards/buttons for softness

---

## Development Phases

### Phase 1: Foundation
- [ ] Initialize Next.js project with TypeScript
- [ ] Set up Tailwind CSS + ShadCN
- [ ] Configure Supabase project
- [ ] Create database schema
- [ ] Set up environment variables

### Phase 2: Scraping & Data Migration
- [ ] Scrape all images from source site
- [ ] Upload images to Supabase Storage
- [ ] Extract and migrate text content
- [ ] Populate database with pricing/flavours

### Phase 3: Public Pages
- [ ] Build page layouts and components
- [ ] Implement navigation with dropdowns
- [ ] Create gallery components
- [ ] Build pricing display
- [ ] Implement contact/inquiry form

### Phase 4: E-Commerce
- [ ] Product listing and detail pages
- [ ] Shopping cart functionality
- [ ] Stripe checkout integration
- [ ] Order confirmation flow
- [ ] Webhook handling

### Phase 5: Admin Dashboard
- [ ] Product management CRUD
- [ ] Gallery image management
- [ ] Order viewing/management
- [ ] Inquiry management
- [ ] (Optional) Add authentication later if needed

### Phase 6: Polish & Deploy
- [ ] SEO optimization
- [ ] Performance optimization
- [ ] Testing
- [ ] Deploy to Vercel
- [ ] DNS/domain setup
- [ ] Go live

---

## Notes

- The original site is built on Wix, so scraping may require handling dynamic content loading
- Shop functionality on original site uses Wix Stores - product data extraction may need manual review
- Consider adding email notifications for new orders/inquiries (Resend or similar)
- WhatsApp integration for quick customer contact
