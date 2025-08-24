# Idle Adventure - Enhanced Edition

## Overview

Idle Adventure is a web-based incremental RPG game where players progress through various skills, engage in combat, and unlock achievements. Built as a full-stack application with React frontend and Express backend, the game features idle/incremental mechanics where progress continues even when not actively playing. Players can level up skills like woodcutting, fishing, mining, cooking, smithing, magic, and farming, fight enemies, collect equipment, and work towards prestige systems.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: React hooks with custom `useGameState` hook for game logic
- **Routing**: Wouter for lightweight client-side routing
- **Data Fetching**: TanStack Query (React Query) for server state management

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for game state management
- **Storage**: In-memory storage (MemStorage class) with interface for future database integration
- **Development**: Vite middleware integration for hot module replacement

### Data Storage Solutions
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Centralized schema definitions in shared directory
- **Current Storage**: Memory-based storage for development/demo purposes
- **Production Ready**: PostgreSQL schema defined but using Neon Database serverless
- **Data Validation**: Zod schemas for runtime type validation

### Game Data Structure
- **Skills System**: Level-based progression with XP, activities, and mastery tracking
- **Player Stats**: Health, attack, defense, gold management
- **Inventory System**: Item storage with quantities
- **Equipment System**: Weapon, armor, and accessory slots
- **Combat System**: Turn-based mechanics with enemy progression
- **Achievement System**: Unlockable goals with point rewards
- **Prestige System**: Game reset mechanics with permanent bonuses

### Component Architecture
- **Game Tabs**: Modular skill tabs (woodcutting, fishing, mining, etc.)
- **UI Components**: Reusable components from shadcn/ui library
- **Game Logic**: Centralized in `/lib/game-logic.ts` and `/lib/game-data.ts`
- **Custom Hooks**: Game state management and mobile responsiveness

## External Dependencies

### Core Technologies
- **@neondatabase/serverless**: Serverless PostgreSQL database connectivity
- **drizzle-orm**: TypeScript ORM for database operations
- **drizzle-kit**: Database migration and schema management tools

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional class name utility

### State Management and Data
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation and schema definition

### Development Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: React support for Vite
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for Replit environment
- **tsx**: TypeScript execution for Node.js

### Utilities
- **date-fns**: Date manipulation and formatting
- **embla-carousel-react**: Carousel component functionality
- **cmdk**: Command palette interface
- **wouter**: Minimal routing library

### Fonts and Icons
- **Google Fonts**: Architects Daughter, DM Sans, Fira Code, Geist Mono
- **Font Awesome**: Icon library via CDN
- **Lucide React**: Modern icon components

The application is designed to be easily deployable on Replit with development-specific plugins and configurations for the Replit environment.