# IRONTRACK - Professional Workout Tracker PRD

## Original Problem Statement
Build a professional workout tracker API with user and admin panels, migrated to Java Spring Boot with MySQL. Features include workout tracking (sets/reps/weight), exercise library, progress analytics, personal records, and monetization with subscription tiers.

## Architecture
- **Backend**: Java 17 + Spring Boot 3.2.0 + MySQL (MariaDB) on port 8001
- **Frontend**: React 19 + Tailwind CSS + Recharts on port 3000
- **Database**: MariaDB 10.11 with Hibernate JPA (auto DDL)
- **Auth**: JWT (Spring Security) with role-based access control (USER, ADMIN)
- **Design**: Dark theme "Performance Pro" with Bebas Neue + Manrope fonts

## User Personas
1. **Fitness Enthusiast (USER)**: Tracks workouts, monitors progress, views personal records
2. **Gym Owner/Admin (ADMIN)**: Manages users, curates exercise library, views system analytics

## Core Requirements (Static)
- [x] JWT Authentication (register/login)
- [x] Role-based access control (USER, ADMIN)
- [x] Dashboard with workout stats and charts
- [x] Workout CRUD (create, read, update, delete)
- [x] Exercise library with categories and filters
- [x] Personal records tracking (auto-detected from workouts)
- [x] Progress analytics with monthly charts
- [x] Admin dashboard with system stats
- [x] Admin user management (enable/disable/delete)
- [x] Admin exercise CRUD management
- [x] Data seeding (21 exercises, admin + demo users)
- [x] Profile management

## What's Been Implemented (April 2026)
### Backend (Java Spring Boot)
- Full REST API with 20+ endpoints
- User, Exercise, Workout, WorkoutExercise, ExerciseSet, PersonalRecord models (JPA entities)
- Spring Security with JWT authentication
- DataSeeder with 21 default exercises and 2 user accounts
- Stats/Analytics endpoints
- Admin management endpoints

### Frontend (React)
- Login/Register pages with dark gym background
- Dashboard with stat cards + Recharts bar chart
- Workouts page with modal for logging (exercises + sets)
- Exercise Library with search and category filters
- Progress page with frequency + volume charts
- Personal Records display
- Profile page with edit capabilities
- Admin Dashboard, Users, and Exercises CRUD pages
- Sidebar navigation with role-based sections

## Prioritized Backlog
### P0 (Must Have)
- [x] Core workout tracking
- [x] Exercise library
- [x] Authentication & authorization
- [x] Admin panel

### P1 (Should Have)
- [ ] Google OAuth integration (Emergent-managed)
- [ ] Stripe payment integration for Premium subscription
- [ ] Calendar view for workout history
- [ ] Workout templates / saved routines

### P2 (Nice to Have)
- [ ] Exercise images/videos
- [ ] Social features (share workouts)
- [ ] Push notifications / reminders
- [ ] Export workouts to CSV/PDF
- [ ] Rest timer during workout
- [ ] Body measurements tracking

## Next Tasks
1. Google OAuth integration
2. Stripe payment for Premium tier ($9.99/month)
3. Calendar view component
4. Workout templates
