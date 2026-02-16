# 🚆 German Train Stations Visualization App

A modern, interactive React application that visualizes train stations across Germany on a Leaflet map with real-time filtering and bidirectional interactions.

## ✨ Features

### Core Features

- **Interactive Map**: Display all German train stations on a Leaflet map centered on Germany
- **Station List**: Comprehensive sidebar list with all stations showing name and city
- **City Filtering**: Real-time search and filter by city name with URL persistence
- **Bidirectional Interaction**:
  - Click a station in the list → Map zooms to that station with smooth animation
  - Click a marker on the map → Sidebar automatically scrolls to highlight the station
- **Map Navigation**:
  - **Scroll Wheel Zoom**: Use mouse wheel to zoom in/out
  - **Pinch Zoom**: Touch devices support pinch-to-zoom
  - **Drag Pan**: Click and drag to move around the map
  - **Boundary Restrictions**: Map is restricted to Germany's borders, preventing panning outside

### Design & UX

- **Modern Dark Theme**: Professional dark interface with amber accents for better visibility
- **Responsive Layout**: Works seamlessly on desktop and tablet devices
- **Smooth Animations**: Zoom, pan, and scroll transitions with smooth easing
- **Visual Feedback**: Selected stations are highlighted with golden markers and styling
- **URL Persistence**: City filter is saved in browser URL search params (`?city=Berlin`)

### Data & Performance

- **Real-time Data Fetching**: Stations automatically loaded from API
- **Error Handling**: Comprehensive error states with retry functionality
- **Loading States**: Clear loading indicators while fetching data
- **Optimized Rendering**: Efficient component architecture with React hooks

## 🛠️ Tech Stack

- **React 19**: Latest React with hooks for state management
- **TypeScript**: Full type safety with no `any` types
- **Leaflet.js + React-Leaflet**: Interactive map visualization
- **Tailwind CSS 4**: Modern utility-first styling
- **Vite**: Lightning-fast build tool and dev server
- **Vitest**: Unit testing framework

## 📋 Requirements Met

### ✅ Data Fetching

- [x] Fetch station data from API
- [x] Handle loading states
- [x] Handle error states with retry
- [x] Data populates both map markers and list

### ✅ Map Visualization

- [x] Display all stations on map
- [x] Center map on Germany by default
- [x] Each station has a marker
- [x] Map updates when filtering is applied
- [x] Restricted to Germany boundaries
- [x] Zoom with wheel/pinch
- [x] Drag to pan (within constraints)

### ✅ Stations List

- [x] Display station name
- [x] Display city
- [x] Updates based on filter
- [x] Clicking a station highlights or zooms to marker

### ✅ City Filter

- [x] Input field to filter by city
- [x] Affects both list and map
- [x] Clear filter functionality
- [x] Persists in URL search params
- [x] Case-insensitive search

### ✅ Interaction

- [x] Station in list → Map zooms with animation
- [x] Marker on map → Sidebar scrolls to station
- [x] Visual feedback for selected station

### ✅ Testing & Code Quality

- [x] Meaningful tests for domain logic (6 test cases)
- [x] Clean, structured code
- [x] Full TypeScript type safety
- [x] No `any` types used
- [x] Comprehensive documentation

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests with UI
pnpm test:ui

# Run specific test file
pnpm test src/core/domain/station.test.ts
```

### Type Checking

```bash
# Check for TypeScript errors
pnpm tsc --noEmit
```

## 📱 Usage

### Filter Stations

1. Type a city name in the filter input field
2. List and map automatically update
3. To clear: Click the ✕ button or delete the text
4. Filter is automatically saved to URL (e.g., `?city=Berlin`)

### Interact with Map

- **Zoom In/Out**: Use scroll wheel or pinch on touch devices
- **Pan**: Click and drag the map in any direction (constrained to Germany)
- **Select Station**: Click any marker to select it (marker turns gold)
- **View Details**: Click marker to open popup with station details

### Interact with List

- **Scroll**: Scroll through the station list
- **Select**: Click any station in the list
- **Map Update**: Map automatically zooms to the selected station
- **Visual Indicator**: Selected station is highlighted with amber background

### Share Filtered View

- Copy the URL from your browser (includes `?city=YourCity`)
- Share with others to show the same filtered view
- URL automatically updates as you change the filter

## 🏗️ Project Structure

```
src/
├── components/
│   ├── CityFilter.tsx          # City search input component
│   ├── StationMap.tsx          # Leaflet map component with ref handling
│   └── StationsList.tsx        # Station list with scrolling
├── core/
│   ├── application/
│   ├── domain/
│   │   ├── station.ts          # Station interface and filtering logic
│   │   └── station.test.ts     # Units tests (6 test cases)
│   └── infrastructure/
│       └── station/            # API repository
├── hooks/
│   └── useStations.ts          # Custom hook for fetching stations
├── App.tsx                     # Main app component with state management
├── main.tsx                    # React entry point
└── index.css                   # Global Tailwind styles
```

## 🎨 Color Scheme

### Dark Theme

- **Background**: Slate-900, Slate-800 (dark grays)
- **Accent**: Amber-500, Amber-400 (warm gold)
- **Borders**: Slate-700 (subtle)
- **Text**: Slate-200, Slate-300 (readable)
- **Hover**: Slate-700/70 (interactive feedback)

### Map Markers

- **Default**: Blue markers for unselected stations
- **Selected**: Gold markers for highlighted stations

## 📍 Germany Boundaries

The map is constrained to Germany's geographic boundaries:

- **Southwest corner**: 47.27°N, 5.87°E (approximately)
- **Northeast corner**: 55.06°N, 15.04°E (approximately)

Users can zoom and pan freely within these bounds but cannot move the map outside Germany.

## 🧪 Testing

### Test Coverage

The application includes 6 comprehensive unit tests for the domain logic:

```
✓ filterStationsByCity - returns all stations when empty
✓ filterStationsByCity - filters exact city match
✓ filterStationsByCity - case-insensitive filtering
✓ filterStationsByCity - partial city name matching
✓ filterStationsByCity - handles no matches
✓ filterStationsByCity - mixed case filtering
```

### Running Tests

```bash
pnpm test              # Run tests once
pnpm test:ui           # Interactive test UI
```

## 📦 Deployment

The app is ready for deployment on any static hosting service:

### Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### GitHub Pages

```bash
# Build
pnpm build

# Deploy dist/ folder using GitHub Pages
```

### Build Output

- Optimized production build: `dist/`
- Includes CSS optimization and code splitting
- Gzip size: ~121 KB (JavaScript)

## 🔧 Architecture

### Component Hierarchy

```
App (state management & routing)
├── CityFilter (search input)
├── StationsList (scrollable list with ref)
└── StationMap (Leaflet map with ref)
```

### State Management

- **React Hooks**: `useState` for local state, `useRef` for DOM references
- **Context**: Could be extended for complex scenarios
- **URL Params**: City filter persisted in browser URL

### API Integration

- **Axios**: HTTP client for API requests
- **Repository Pattern**: Clean separation of concerns
- **Error Boundaries**: Comprehensive error handling

## 🐛 Known Limitations

- Only shows German cities (by design)
- Map boundaries are approximate (for demonstration)
- Real-time station updates not implemented (static API)
- Mobile: Some interactions improved with touch events

## 📝 Environment Variables

No environment variables required for the base configuration. API URL can be configured in `src/core/infrastructure/station/index.ts`.

## 🤝 Contributing

When contributing, please:

1. Follow TypeScript strict mode
2. Avoid `any` types
3. Add tests for new features
4. Maintain the existing code style
5. Update this README with new features

## 📄 License

MIT License - feel free to use this project for educational or commercial purposes.

---

**Built with ❤️ for the PANTOhealth Frontend Assignment**
