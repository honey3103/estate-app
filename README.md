# BrickNest Realty Collective

A modern, luxury real estate landing page showcasing premium Indian properties. Built with React 19, TypeScript, Vite, and Tailwind CSS, featuring stunning glassmorphic design and anime.js-powered animations.

## Features

- **Modern Tech Stack**: React 19, TypeScript, Vite 7, Tailwind CSS 3
- **Advanced Animations**: Anime.js timeline animations, parallax effects, scroll progress indicator
- **Property Search**: Real-time filtering by city, property type, and budget
- **Responsive Design**: Mobile-first approach with glassmorphic UI elements
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation support
- **Performance**: Lazy loading, error boundaries, optimized animations
- **Type Safety**: Fully typed with TypeScript
- **Code Quality**: ESLint configuration, organized component structure

## Project Structure

```
estate-app/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   └── tubelight-navbar.tsx    # Animated navbar component
│   │   └── ErrorBoundary.tsx            # Error boundary wrapper
│   ├── data/
│   │   ├── types.ts                     # TypeScript interfaces
│   │   ├── properties.ts                # Property listings data
│   │   ├── testimonials.ts              # Customer testimonials
│   │   └── stats.ts                     # Statistics data
│   ├── hooks/
│   │   └── usePropertySearch.ts         # Search functionality hook
│   ├── lib/
│   │   └── utils.ts                     # Utility functions
│   ├── App.tsx                          # Main application component
│   ├── main.tsx                         # Application entry point
│   └── index.css                        # Global styles & Tailwind imports
├── public/                              # Static assets
├── .env                                 # Environment variables
├── .env.example                         # Environment variables template
├── vite.config.js                       # Vite configuration
├── tailwind.config.js                   # Tailwind CSS configuration
└── tsconfig.json                        # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd estate-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and update the values:
   - `VITE_PHONE_NUMBER`: Contact phone number
   - `VITE_WHATSAPP_NUMBER`: WhatsApp contact number

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Key Features

### Property Search

The application includes a fully functional property search system:

- **City Filter**: Search properties by major Indian cities (Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune)
- **Property Type**: Filter by Buy, Rent, Commercial, or Luxury Villas
- **Budget Filter**: Free-text budget input
- **Real-time Results**: Instant filtering with result count
- **Empty States**: User-friendly messages when no results found

### Animations

- **Hero Section**: Staggered entry animations for headline and CTAs
- **Scroll Progress**: Animated progress bar at the top
- **Parallax Effects**: Multiple parallax layers with depth
- **Counter Animations**: Animated statistics on scroll
- **Property Cards**: Fade-in animations on scroll
- **Reduced Motion**: Respects user's motion preferences

### Design System

- **Colors**:
  - Primary: Blue (#3E63F5)
  - Secondary: Dark Navy (#050816)
  - Accent: Yellow (#F5C518)
  - Surface: Deep Blue (#101B37)
- **Typography**: Urbanist (headings), Inter (body)
- **Effects**: Glassmorphism, backdrop blur, gradient overlays
- **Shadows**: Custom shadow utilities for depth

## Technologies Used

### Core

- **React 19.1.1**: Latest React with improved performance
- **TypeScript 5.x**: Type safety and better developer experience
- **Vite 7.1.7**: Lightning-fast development and optimized builds

### Styling

- **Tailwind CSS 3.4.14**: Utility-first CSS framework
- **PostCSS**: CSS processing with Autoprefixer

### Animation

- **Anime.js 4.2.2**: Powerful animation library
- **Framer Motion**: React animation library (navbar component)

### UI/Icons

- **Lucide React 0.552.0**: Beautiful icon library

### Development Tools

- **ESLint 9.x**: Code linting with React hooks plugin
- **TypeScript ESLint**: TypeScript-specific linting rules

## Environment Variables

All environment variables must be prefixed with `VITE_` to be accessible in the application:

```env
VITE_PHONE_NUMBER=+919876543210
VITE_WHATSAPP_NUMBER=919876543210
VITE_SITE_TITLE=BrickNest Realty Collective
VITE_SITE_DESCRIPTION=Premium Indian real estate crafted for 2025 buyers
```

## Component Architecture

### App.tsx

Main application component containing:
- Navigation bar
- Hero section with animated content
- Property search form
- Featured properties grid
- Statistics section
- Testimonials
- Contact/CTA section
- Footer

### Custom Hooks

**usePropertySearch**: Manages search state and filtering logic
```typescript
const { filters, filteredProperties, isSearching, updateFilter, handleSearch, resetSearch } = usePropertySearch(properties)
```

### Error Boundary

Wraps the entire application to catch and handle React errors gracefully, providing user-friendly error messages.

## Development

### Code Style

- Use functional components with hooks
- Prefer TypeScript interfaces over types
- Follow Tailwind's utility-first approach
- Keep components focused and single-purpose
- Extract data to separate files in `src/data/`

### Adding New Properties

Edit `src/data/properties.ts`:

```typescript
export const featuredProperties: Property[] = [
  {
    id: 4,
    name: 'Your Property Name',
    location: 'City, State',
    price: '₹X.X Cr onwards',
    image: 'image-url',
    tag: 'Property Type',
    highlights: ['Feature 1', 'Feature 2'],
  },
  // ...
]
```

### Customizing Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#3E63F5',
      secondary: '#050816',
      accent: '#F5C518',
      // ...
    },
  },
}
```

## Performance Considerations

- Images use `loading="lazy"` attribute
- Animations respect `prefers-reduced-motion`
- Efficient scroll handlers with `requestAnimationFrame`
- Memoized search results with `useMemo`
- Code splitting with dynamic imports (anime.js)

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- iOS Safari (latest 2 versions)
- Android Chrome (latest 2 versions)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is proprietary and confidential.

## Support

For support, contact BrickNest Realty Collective:
- Phone: As configured in `.env`
- WhatsApp: As configured in `.env`

---

Built with ❤️ by Claude Code
