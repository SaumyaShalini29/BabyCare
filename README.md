# 🍼 BabyGlow – Aesthetic Baby Care UI

> Pure frontend baby care application built with React, focusing on UI aesthetics, animations, and user-friendly experience for new parents.

## ✨ Features

### 🏠 Multi-Page Navigation
- **Home** - Welcome dashboard with quick navigation cards
- **Trackers** - Feed, sleep, diaper logging with CSS progress rings
- **Milestones** - Horizontal timeline with editable text
- **Vaccinations** - Color-coded timeline (completed/upcoming/missed)
- **Memories** - Polaroid-style photo cards with hover effects
- **Settings** - Theme playground with live CSS customization

### 🎨 Frontend-Focused Highlights
- **Theme Switcher**: Light / Dusk / Baby Pink themes with live CSS variables
- **Font Playground**: Choose between Rounded, Editorial, and Humanist font styles
- **Radius Slider**: Adjust border-radius globally (8px - 28px)
- **Progress Rings**: Pure CSS animated progress indicators
- **Floating Animations**: Smooth baby icon animations on hero section
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **LocalStorage**: Persists theme preferences across sessions

## 🛠 Tech Stack

- **React** (JSX components, hooks, state)
- **React Router** (client-side routing)
- **CSS** (CSS variables, gradients, animations)
- **Vite** (fast build tool & dev server)
- **LocalStorage** (theme persistence)

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173/` to view the app.

### Build

```bash
npm run build
```

## 📂 Project Structure

```
src/
├── components/
│   ├── BabyHeader.jsx        # Hero section component
│   ├── Navigation.jsx         # Main navigation bar
│   ├── TrackerCard.jsx        # Interactive tracker card
│   ├── MilestoneTimeline.jsx  # Horizontal milestone strip
│   ├── VaccineTimeline.jsx    # Vertical vaccine list
│   ├── MemoryWall.jsx         # Polaroid memory cards
│   └── ThemeSwitcher.jsx      # Theme customization panel
├── pages/
│   ├── HomePage.jsx           # Landing page with nav cards
│   ├── TrackersPage.jsx       # Tracker management
│   ├── MilestonesPage.jsx     # Milestone timeline
│   ├── VaccinesPage.jsx       # Vaccination timeline
│   ├── MemoriesPage.jsx       # Memory wall
│   └── SettingsPage.jsx       # Theme playground
├── App.jsx                    # Main app with routing
├── App.css                    # Global styles
└── main.jsx                   # Entry point
```

## 🎯 Key Design Decisions

1. **No Backend**: All data is dummy/local for pure frontend showcase
2. **CSS Variables**: Dynamic theming without CSS-in-JS overhead
3. **Component Isolation**: Each page/component is self-contained
4. **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation
5. **Performance**: Minimal dependencies, optimized animations

## 💡 Resume Line

_"Designed a baby care frontend application using React focusing on UI aesthetics, animations, and user-friendly experience for new parents. Implemented multi-page routing, live theme customization, and interactive UI components with pure CSS."_

## 📸 Screenshots

(Add screenshots of each page here when ready)

## 🤝 Contributing

This is a portfolio/learning project. Feel free to fork and customize!

## 📄 License

MIT
