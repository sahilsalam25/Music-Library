# Music Library - Micro Frontend Architecture Demo

A comprehensive music library application demonstrating React fundamentals, micro frontend architecture, role-based authentication, and advanced JavaScript array methods.

## 🎯 Features

### Core Functionality
- **Music Library UI**: Clean, modern interface for browsing songs
- **Advanced Filtering**: Search, sort, and group by album, artist, or title
- **Role-Based Access**: Admin and user roles with different permissions
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Technical Implementation
- **React Hooks**: Functional components with useState, useEffect, useContext
- **JavaScript Array Methods**: Extensive use of map, filter, reduce, and sort
- **Mock JWT Authentication**: In-memory authentication with localStorage persistence
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Modern, responsive styling

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd music-library
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🔐 Demo Credentials

### Admin Account
- **Username**: `admin`
- **Password**: `admin123`
- **Permissions**: Can view, add, and delete songs

### User Account
- **Username**: `user`
- **Password**: `user123`
- **Permissions**: Can only view and filter songs

## 🏗️ Architecture

### Authentication System
- **Mock JWT**: Simulated JWT tokens stored in localStorage
- **Role-Based Access Control**: Different UI controls based on user role
- **Context API**: Global authentication state management

### Data Management
- **Mock Data**: Pre-populated with classic songs for demonstration
- **Local State**: Songs managed with React useState
- **Filtering Logic**: Real-time search and sorting using JavaScript array methods

### Component Structure
```
src/
├── components/
│   ├── LoginForm.tsx          # Authentication interface
│   ├── Header.tsx             # Navigation and user info
│   └── MusicLibrary/          # Music library components
│       ├── index.tsx          # Main container
│       ├── FilterControls.tsx # Search, sort, group controls
│       ├── AddSongForm.tsx    # Admin-only song creation
│       ├── SongCard.tsx       # Individual song display
│       └── SongList.tsx       # Song grid with grouping
├── contexts/
│   └── AuthContext.tsx        # Authentication state
├── utils/
│   └── auth.ts               # Authentication utilities
├── types/
│   └── index.ts              # TypeScript definitions
└── data/
    └── mockData.ts           # Sample song data
```

## 🎵 JavaScript Array Methods Usage

The application extensively demonstrates JavaScript's built-in array methods:

### Filter
```typescript
// Search functionality
const filteredSongs = songs.filter(song => {
  const searchTerm = filters.search.toLowerCase();
  return (
    song.title.toLowerCase().includes(searchTerm) ||
    song.artist.toLowerCase().includes(searchTerm) ||
    song.album.toLowerCase().includes(searchTerm)
  );
});
```

### Sort
```typescript
// Dynamic sorting by different fields
filteredSongs.sort((a, b) => {
  let aValue = a[filters.sortBy];
  let bValue = b[filters.sortBy];
  
  if (aValue < bValue) return filters.sortOrder === 'asc' ? -1 : 1;
  if (aValue > bValue) return filters.sortOrder === 'asc' ? 1 : -1;
  return 0;
});
```

### Reduce
```typescript
// Grouping songs by artist or album
const groupedSongs = filteredSongs.reduce((groups, song) => {
  const key = filters.groupBy === 'artist' ? song.artist : song.album;
  if (!groups[key]) {
    groups[key] = [];
  }
  groups[key].push(song);
  return groups;
}, {} as Record<string, Song[]>);
```

### Map
```typescript
// Rendering song components
{songs.map(song => (
  <SongCard
    key={song.id}
    song={song}
    onDelete={onDeleteSong}
  />
))}
```

## 🎨 Design Features

- **Modern UI**: Clean, professional interface with subtle animations
- **Responsive Layout**: Adapts to different screen sizes
- **Visual Hierarchy**: Clear typography and spacing
- **Interactive Elements**: Hover states and smooth transitions
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 🔧 Technical Decisions

### State Management
- **Context API**: Used for global authentication state
- **Local State**: Component-level state for songs and filters
- **No Redux**: Kept simple as per requirements

### Styling
- **Tailwind CSS**: Utility-first CSS framework for rapid development
- **Custom Components**: Reusable UI components with consistent styling
- **Responsive Design**: Mobile-first approach with breakpoints

### Type Safety
- **TypeScript**: Full type coverage for better development experience
- **Interface Definitions**: Clear contracts for data structures
- **Type Guards**: Runtime type checking where needed

## 📱 Responsive Design

The application is fully responsive with:
- **Mobile**: Single column layout, touch-friendly controls
- **Tablet**: Two-column grid, optimized spacing
- **Desktop**: Three-column grid, full feature set

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

The application is ready for deployment to platforms like:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## 🧪 Future Enhancements

Potential improvements for a production version:
- Real backend API integration
- Persistent data storage
- Audio playback functionality
- Playlist management
- User preferences
- Advanced search filters
- Bulk operations
- Import/export functionality

## 📄 License

This project is created for educational purposes as part of a technical assignment demonstrating React fundamentals and micro frontend architecture concepts.