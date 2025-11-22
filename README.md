# EcoEat - Sustainable Food Delivery App

A modern, eco-friendly food delivery application built with React and Tailwind CSS. Browse restaurants, filter by dietary preferences, add items to cart, and track your order in real-time.

## Features

- 🍽️ **Restaurant Browsing**: Browse through a curated list of restaurants with eco-friendly options
- 🔍 **Search & Filters**: Search restaurants and filter by dietary preferences (vegan, vegetarian, gluten-free, etc.)
- ❤️ **Favorites**: Save your favorite restaurants
- 🛒 **Shopping Cart**: Add items to cart with detailed pricing breakdown
- 📦 **Order Tracking**: Real-time order tracking with progress updates
- 🌱 **Eco-Friendly Focus**: Highlight restaurants with sustainable packaging

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
Delivery-App/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind CSS imports
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── postcss.config.js    # PostCSS configuration
```

## Features Overview

### Home View
- Hero section with search functionality
- Filter chips for quick filtering
- Dietary filter modal
- Restaurant cards with ratings, delivery time, and distance

### Restaurant View
- Restaurant header with image and details
- Menu items with nutritional information
- Add to cart functionality

### Cart View
- Cart items list
- Price breakdown (subtotal, delivery fee, service fee)
- Place order button

### Tracking View
- Order progress bar
- Status steps (Confirmed → Picked Up → On the Way → Delivered)
- Courier information
- Real-time progress updates

## Customization

You can customize the app by:
- Modifying restaurant data in `RESTAURANTS` array
- Adjusting colors in Tailwind classes (currently using emerald/teal theme)
- Adding new dietary filters in `DIET_FILTERS` array
- Modifying delivery fees and service fees in the cart calculation

## License

This project is open source and available for personal and commercial use.

