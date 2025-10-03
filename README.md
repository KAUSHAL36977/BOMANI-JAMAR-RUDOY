# BOMANI Luxury Automotive

A premium luxury automotive website showcasing the BOMANI brand with sophisticated animations, 3D effects, and modern design.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Responsive Design** for all devices
- **Performance Optimized** with lazy loading
- **SEO Ready** with metadata
- **Modern UI Components** with shadcn/ui

## Getting Started

### Prerequisites

- Node.js 18.0.0 or later
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── App.tsx            # Main app component
├── components/            # React components
│   ├── ui/                # shadcn/ui components
│   └── figma/             # Custom components
├── lib/                   # Utility functions
├── public/                # Static assets
│   └── images/            # Image assets
└── styles/                # Global styles
```

## Components

- **Enhanced3DHero**: Main hero section with 3D car viewer
- **EnhancedNavigation**: Premium navigation with scroll effects
- **PerformanceSection**: Performance statistics showcase
- **CarConfigurator3D**: Interactive 3D car configurator
- **BrandStoryTimeline**: Company timeline with animations
- **DesignPhilosophy**: Design principles showcase
- **InteractiveGallery**: Image gallery with zoom functionality
- **InnovationShowcase**: Technology innovations
- **ExperienceCenter**: Experience center locations
- **ContactSection**: Contact form and information

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Lucide React**: Icon library
- **shadcn/ui**: Component library
- **Radix UI**: Headless UI components

## Performance Features

- Lazy loading of heavy components
- Image optimization with Next.js Image
- Code splitting and dynamic imports
- SEO optimization with metadata
- Responsive images with proper sizing

## Customization

The website is fully customizable through:

- Tailwind CSS classes for styling
- Component props for functionality
- Image assets in `/public/images/`
- Configuration in `tailwind.config.ts`

## License

This project is licensed under the MIT License.
