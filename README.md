# 💎 BB Collections - Galactic Royalties Gallery

![App Preview](https://imgix.cosmicjs.com/fa0ed0e0-b4e9-11f0-96ec-67710e5c8440-photo-1622434641406-a158123450f9-1761757742891.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A sophisticated luxury collectibles showcase platform celebrating humanity's most invaluable treasures. This elegant web application presents a curated collection of masterpiece paintings, precious jewels, historical artifacts, and luxury timepieces.

## ✨ Features

- 💎 **Dynamic Gallery Showcase** - Browse curated collection with detailed information
- 🎨 **Category Filtering** - Filter by Paintings, Jewels, Artifacts, and Timepieces
- 👑 **Leadership Profiles** - Dedicated section for founder and leadership team
- 🎬 **Creative Visionaries** - Special spotlight section with dramatic presentation
- ⭐ **Customer Reviews** - Authentic testimonials with ratings and profiles
- 📱 **Responsive Design** - Seamless experience across all devices
- 🖼️ **Individual Item Pages** - Deep-dive into each collection item
- 🔍 **SEO Optimized** - Proper meta tags and structured data

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69024471271316ad9f4cc320&clone_repository=69024b18271316ad9f4cc3fa)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "create a duplicate website which is totally clone of https://bb-collections-galactic-royalties-e-orpin.cosmic.site/ with my some several changes"

### Code Generation Prompt

> Based on the content model I created for "create a duplicate website which is totally clone of https://bb-collections-galactic-royalties-e-orpin.cosmic.site/ with my some several changes", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless content management
- **Bun** - Fast JavaScript runtime and package manager

## 🚀 Getting Started

### Prerequisites

- Bun installed on your machine
- A Cosmic account with your bucket credentials

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd bb-collections-gallery
```

2. Install dependencies:
```bash
bun install
```

3. Create a `.env.local` file in the root directory:
```env
COSMIC_BUCKET_SLUG=bb-collections-production-8bfd81d0-b4e6-11f0-98dd-e39fe68afb4b
COSMIC_READ_KEY=RfBNg4x2ED9lvJO1klaKM0CPPFjIcbDB7QzVbXra9ZYPqydMrL
```

4. Run the development server:
```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📚 Cosmic SDK Examples

### Fetching Gallery Items

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all gallery items with category filtering
const { objects: items } = await cosmic.objects
  .find({ type: 'gallery-items' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Get items by category
const { objects: paintings } = await cosmic.objects
  .find({ 
    type: 'gallery-items',
    'metadata.category.key': 'painting'
  })
  .depth(1)
```

### Fetching Single Item

```typescript
// Get specific gallery item by slug
const { object: item } = await cosmic.objects
  .findOne({
    type: 'gallery-items',
    slug: 'breguet-grande-complication-marie-antoinette'
  })
  .depth(1)
```

### Fetching Reviews

```typescript
// Get all reviews with ratings
const { objects: reviews } = await cosmic.objects
  .find({ type: 'reviews' })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

## 🎨 Cosmic CMS Integration

This application uses the following Cosmic object types:

### Gallery Items
- **item_name** (text) - Name of the collectible
- **category** (select-dropdown) - painting, jewel, artifact, or timepiece
- **image** (file) - High-resolution image
- **estimated_value** (text) - Monetary value
- **description** (html-textarea) - Detailed description
- **historical_significance** (textarea) - Historical context
- **creator_origin** (text) - Creator and origin information
- **year** (text) - Year of creation

### Leadership
- **full_name** (text) - Leader's name
- **title** (text) - Professional title
- **portrait** (file) - Profile photo
- **bio** (html-textarea) - Biography
- **signature_quote** (textarea) - Personal quote
- **display_order** (number) - Ordering

### Creative Visionaries
- **full_name** (text) - Visionary's name
- **title_designation** (text) - Title designation
- **specializations** (textarea) - Areas of expertise
- **portrait** (file) - Profile photo
- **logo_emblem** (file) - Personal logo
- **philosophy_quote** (textarea) - Philosophy
- **achievements** (html-textarea) - Achievements showcase

### Reviews
- **reviewer_name** (text) - Name
- **title_profession** (text) - Profession
- **profile_photo** (file) - Photo
- **review_text** (textarea) - Review content
- **rating** (number) - Star rating

## 🌐 Deployment Options

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
4. Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository in Netlify
3. Add environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
4. Set build command: `bun run build`
5. Set publish directory: `.next`
6. Deploy

## 📝 License

MIT

<!-- README_END -->