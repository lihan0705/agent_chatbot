# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a ChatGPT-like chat interface built with React, featuring a modern UI with conversation management, authentication, and theming. The application is a single-page frontend with simulated backend API calls (ready to be replaced with real API endpoints).

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:5173 by default)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Tech Stack

- **React 18.2** - UI framework
- **Vite 4.4** - Build tool and dev server
- **Tailwind CSS 3.3** - Utility-first CSS framework with dark mode support
- **Lucide React** - Icon library

## Architecture

### Single Component Architecture
The entire application is contained in a single `App.jsx` component (620 lines). This is a simple architecture suitable for small applications but may benefit from component extraction as it grows.

### State Management
All state is managed with React's `useState` hooks at the top level:
- `conversations` - Array of conversation objects with id, title, createdAt
- `messages` - Object keyed by conversation ID, containing arrays of message objects
- `activeConversation` - ID of currently displayed conversation
- `authToken` - Authentication token (simulated)
- `isDarkMode` - Boolean for theme switching

### Key Features
1. **Conversation Management**: Multiple conversations stored in state, switchable via sidebar
2. **Authentication**: Mock authentication system with modal login (App.jsx:107-128, 131-146)
3. **Message Handling**: Async message sending with simulated backend API (App.jsx:64-105, 181-238)
4. **Dark Mode**: Toggle between light/dark themes using Tailwind's class-based dark mode
5. **Export/Import**: Conversations can be exported as JSON files

### Simulated Backend
The functions `send_message_to_backend` (App.jsx:64-105) and `authenticateUser` (App.jsx:108-128) contain commented-out real API implementations. To connect to a real backend:
1. Uncomment the fetch calls
2. Replace the simulated Promise/setTimeout logic
3. Configure the API endpoints (likely needs VITE_API_URL environment variable)

### Performance Optimizations
- `useMemo` hooks for sorted conversations (App.jsx:35-37) and active messages (App.jsx:40-42)
- `useCallback` hooks for message operations (copy, delete) and scroll behavior
- These prevent unnecessary re-renders during state updates

## Styling

- Tailwind configured for dark mode with `class` strategy (tailwind.config.js:7)
- Dark mode toggled by adding/removing `dark` class on `<html>` element (App.jsx:55-61)
- Custom scrollbar styles in index.css
- Content paths in tailwind.config.js only include index.html and App.jsx (may need updating if components are extracted)

## Entry Point

- `index.html` loads `main.jsx` which renders `<App />` into `#root`
- Single page application with no routing

## Potential Improvements

- Extract components from the monolithic App.jsx (Sidebar, ChatArea, Message, AuthModal, etc.)
- Add TypeScript for type safety
- Implement actual API integration
- Add routing (React Router) for shareable conversation URLs
- Add testing (Jest, React Testing Library)
- Consider state management library (Redux, Zustand) if complexity grows
