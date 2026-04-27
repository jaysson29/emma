# Paws N Claws 🐾

A modern, responsive, and beautifully designed web application built for a premium pet sitting and house sitting business. This platform showcases services, client testimonials, a dynamic image gallery, and a streamlined contact flow to secure bookings.

**Live Demo:** [https://emma-gules.vercel.app](https://emma-gules.vercel.app)

## ✨ Features

- 🎨 **Modern Aesthetics & Animations**: Smooth CSS transitions, dynamic hover effects, and a premium frosted-glass (backdrop blur) design system.
- 🌗 **Dark Mode Support**: Context-aware Dark & Light mode integration via `next-themes` with a seamlessly animated Sun/Moon toggle.
- 📱 **Fully Responsive Layout**: Painstakingly optimized across mobile, tablet, and desktop devices.
- 📸 **Dynamic Masonry Gallery**: Beautiful overlapping image grid featuring a custom Lightbox viewing experience and protected Admin Upload mechanics.
- ⭐ **Client Testimonials**: Dedicated reviews system spotlighting successful house-sits and happy pets.
- 📧 **Direct Booking System**: An integrated Contact form locking into House Sitting inquiries, designed for effortless client communication.
- 🏎️ **Optimized Performance**: Built on top of the robust Next.js 15 App Router architecture.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (React)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theming**: `next-themes`

## 🚀 Getting Started

First, install the necessary dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

Here's a brief overview of the core project structure:

- `src/app/page.tsx` - The main landing page showcasing the Hero, Services, and core CTA.
- `src/app/about/` - Bio page detailing the background and passion behind Paws N Claws.
- `src/app/contact/` - Booking area and general inquiries.
- `src/app/gallery/` - Admin-controlled masonry image gallery.
- `src/app/testimonials/` - Reviews and feedback from satisfied pet owners.
- `src/app/terms/` - Compliance, Booking Policies, and Liability terms.
- `src/components/` - Reusable architecture components such as `Navbar`, `Footer`, `ThemeToggle`, `GalleryGrid`, and `HeroCarousel`.

## 🎨 Theme Configuration

This application leverages the latest **Tailwind v4** architecture. Dark mode is explicitly configured using the class-based strategy (`dark:`) mapped to the standard layout provider, overriding aggressive browser-level themes dynamically and reliably.

---

> Built with ❤️ for our furry friends.
