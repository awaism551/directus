# Directus CMS Setup Guide

This guide will help you set up the required collections in Directus to make your Next.js website fully dynamic.

## Required Collections

### 1. Homepage Collection (Single Item)

**Collection Name:** `homepage`
**Type:** Single Item

**Fields:**
- `hero_title` (String) - Main headline
- `hero_subtitle` (Text) - Subtitle/description  
- `hero_cta_text` (String) - Call-to-action button text
- `hero_cta_link` (String) - CTA button URL
- `hero_image` (File) - Hero background image
- `meta_title` (String) - SEO title
- `meta_description` (Text) - SEO description
- `meta_keywords` (String) - SEO keywords

**Sample Data:**
```
hero_title: "Welcome to Our Amazing Website"
hero_subtitle: "Discover the power of modern web development with Next.js and Directus CMS"
hero_cta_text: "Get Started"
hero_cta_link: "/contact"
meta_title: "Home - My Amazing Website"
meta_description: "A modern website built with Next.js and Directus CMS"
meta_keywords: "nextjs, directus, cms, website"
```

### 2. Features Collection (Multiple Items)

**Collection Name:** `features`
**Type:** Multiple Items

**Fields:**
- `title` (String) - Feature title
- `description` (Text) - Feature description
- `icon` (File) - Feature icon (64x64px recommended)
- `order` (Integer) - Display order

**Sample Data:**
```
Feature 1:
- title: "Fast Performance"
- description: "Lightning-fast loading times with Next.js optimization"
- order: 1

Feature 2:
- title: "Easy Content Management"
- description: "Manage your content easily with Directus admin panel"
- order: 2

Feature 3:
- title: "Responsive Design"
- description: "Beautiful design that works on all devices"
- order: 3
```

### 3. Pages Collection (Multiple Items)

**Collection Name:** `pages`
**Type:** Multiple Items

**Fields:**
- `title` (String) - Page title
- `slug` (String) - URL slug (unique)
- `content` (Text) - Page content (HTML)
- `meta_title` (String) - SEO title
- `meta_description` (Text) - SEO description
- `status` (String) - Published/Draft

## Setup Instructions

1. **Access Directus Admin Panel**
   - Go to: `https://firsttestproject.directus.app/admin`
   - Login with your credentials

2. **Create Collections**
   - Navigate to **Settings** → **Data Model**
   - Click **Create Collection** for each collection above
   - Set the appropriate type (Single Item vs Multiple Items)
   - Add all the required fields with correct types

3. **Set Permissions**
   - Go to **Settings** → **Roles & Permissions**
   - For each collection, ensure **Public** role has **Read** permissions
   - This allows your website to fetch data without authentication

4. **Add Sample Data**
   - Go to **Content** → **[Collection Name]**
   - Create items with the sample data provided above
   - Upload images for hero_image and feature icons

5. **Test Your Website**
   - Run `npm run dev` in your project
   - Visit `http://localhost:3000`
   - You should see your dynamic content from Directus

## File Structure

Your updated project structure:
```
app/
├── layout.js          # Root layout with Tailwind CSS
├── page.jsx           # Dynamic homepage
├── [slug]/
│   └── page.jsx       # Dynamic pages
└── globals.css        # Tailwind CSS styles

lib/
└── directus.js        # Directus SDK configuration
```

## Features

✅ **Fully Dynamic Content** - All content comes from Directus CMS
✅ **Responsive Design** - Built with Tailwind CSS
✅ **SEO Optimized** - Dynamic meta tags
✅ **Image Optimization** - Next.js Image component
✅ **Error Handling** - Graceful fallbacks for missing content
✅ **Modern UI** - Beautiful hero section, features grid, and CTA sections

## Next Steps

1. Create the collections in Directus
2. Add your content
3. Customize the styling in `app/page.jsx`
4. Add more sections as needed (testimonials, blog posts, etc.)
5. Set up additional dynamic pages using the `[slug]` route

Your website is now fully dynamic and content-managed through Directus! 🎉
