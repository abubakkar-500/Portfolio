# Portfolio Website

## Overview

This is a modern personal portfolio website built as a single-page application showcasing frontend development skills. The project serves as an interactive resume and contact platform, featuring sections for personal introduction, skills showcase, hobbies, and a contact form. The application demonstrates proficiency in modern web technologies including React, TypeScript, and contemporary UI design patterns.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system using CSS variables for consistent theming
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **State Management**: TanStack Query (React Query) for server state management and API interactions
- **Form Handling**: React Hook Form with Zod schema validation for type-safe form processing

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful endpoints for contact form submission and data retrieval
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **Session Management**: Express sessions with PostgreSQL session store configuration

### Database Architecture
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with connection pooling via Neon Database serverless driver
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Data Validation**: Zod schemas for runtime type checking and validation

### Development Environment
- **Build Tool**: Vite for fast development and optimized production builds
- **Development Server**: Vite dev server with HMR (Hot Module Replacement)
- **TypeScript**: Strict configuration with path mapping for clean imports
- **Code Quality**: ESLint and Prettier integration through Vite plugins

### Component Architecture
- **Design System**: Custom theme with navy color palette and consistent spacing
- **Layout**: Semantic HTML structure with header, sections, and footer
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Accessibility**: ARIA labels, semantic markup, and keyboard navigation support
- **Animation**: CSS transitions and hover effects for enhanced user experience

## External Dependencies

### Core Framework Dependencies
- **React**: Component library and rendering engine
- **TypeScript**: Static type checking and enhanced developer experience
- **Vite**: Build tool and development server
- **Express**: Backend web framework

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Headless component primitives for accessibility
- **Shadcn/ui**: Pre-built component library
- **Lucide React**: Icon library for consistent iconography

### Data Management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management and validation
- **Zod**: Schema validation and type inference
- **Drizzle ORM**: Database ORM and query builder

### Database and Storage
- **PostgreSQL**: Primary database system
- **Neon Database**: Serverless PostgreSQL provider
- **Connect PG Simple**: PostgreSQL session store for Express

### Development Tools
- **Replit**: Development environment with specialized plugins
- **PostCSS**: CSS processing and autoprefixing
- **Date-fns**: Date manipulation and formatting utilities

### Utility Libraries
- **Class Variance Authority**: Component variant management
- **CLSX**: Conditional className utility
- **Wouter**: Lightweight routing library
- **Nanoid**: Unique ID generation