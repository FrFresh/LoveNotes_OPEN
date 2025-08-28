# Overview

With Love is a comprehensive caregiving support platform designed to help family members coordinate care tasks, appointments, and communication for their loved ones. The platform focuses on stroke recovery and mobility support, providing tools to manage daily care routines, share family updates, and track appointments through an intuitive dashboard interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The application uses a modern React-based frontend with TypeScript, built using Vite as the build tool. The UI is constructed with shadcn/ui components and Radix UI primitives, styled with Tailwind CSS. The application implements client-side routing using Wouter and state management through React Query for server state and React Context for authentication state.

## Backend Architecture
The backend follows a Node.js/Express architecture with TypeScript support. The server provides RESTful API endpoints for managing users, care tasks, shared notes, and appointments. The application uses a hybrid data storage approach, combining PostgreSQL for structured data with Firebase for real-time features like family notes and user authentication.

## Data Storage Solutions
The application implements a dual database strategy:
- **PostgreSQL with Drizzle ORM**: Primary database for structured data including users, care tasks, caregiver profiles, and appointments
- **Firebase Firestore**: Real-time database for collaborative features like family notes and shared updates
- **Firebase Realtime Database**: Additional real-time functionality and user presence features

## Authentication and Authorization
Firebase Authentication handles user management with email/password authentication. The system supports role-based access with caregiver, family-member, and admin roles. Firebase Security Rules manage data access permissions, particularly for family notes sharing between authorized family members.

## External Dependencies

### Healthcare Data Integration
- **Epic FHIR API**: Integration for accessing electronic health records and appointment data using OAuth 2.0 authentication
- **ClinicalTrials.gov API**: Fetches relevant clinical trial information based on medical conditions

### UI and Styling
- **Radix UI**: Comprehensive component library for accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom theming
- **Framer Motion**: Animation library for smooth transitions and interactions
- **FullCalendar**: Calendar component for appointment and task visualization

### Development Tools
- **Drizzle ORM**: Type-safe database ORM for PostgreSQL operations
- **Neon Database**: Serverless PostgreSQL hosting solution
- **Firebase SDK**: Authentication, Firestore, and Realtime Database services
- **React Query**: Server state management and caching
- **Zod**: Runtime type validation for form data and API responses