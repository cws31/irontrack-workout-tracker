# IRONTRACK - Professional Workout Tracker PRD

## Original Problem Statement
Build a professional workout tracker API with user and admin panels, Java Spring Boot with MySQL. Features: workout tracking, exercise library, progress analytics, personal records, subscription tiers, Google OAuth, Calendar view, Workout Templates, Streak Gamification.

## Architecture
- **Backend**: Java 17 + Spring Boot 3.2.0 + MySQL (MariaDB) on port 8001
- **Frontend**: React 19 + Tailwind CSS + Recharts + Phosphor Icons on port 3000
- **Database**: MariaDB 10.11 with Hibernate JPA (auto DDL)
- **Auth**: JWT (Spring Security) + Google OAuth (Emergent-managed)
- **Design**: Dark theme "Performance Pro" with Bebas Neue + Manrope fonts

## User Personas
1. **Fitness Enthusiast (USER)**: Tracks workouts, monitors progress, views personal records, uses templates
2. **Gym Owner/Admin (ADMIN)**: Manages users, curates exercise library, views system analytics

## What's Been Implemented (April 2026)

### Phase 1 - Core Features
- [x] JWT Authentication (register/login)
- [x] Role-based access control (USER, ADMIN)
- [x] Dashboard with workout stats, charts, and streak card
- [x] Workout CRUD (create, read, update, delete) with sets/reps/weight
- [x] Exercise library with 27+ exercises, categories and filters
- [x] Personal records tracking (auto-detected from workouts)
- [x] Progress analytics with monthly charts
- [x] Admin dashboard with system stats
- [x] Admin user management (enable/disable/delete)
- [x] Admin exercise CRUD management
- [x] Profile management

### Phase 2 - Advanced Features
- [x] Google OAuth login (Emergent-managed, "Continue with Google" button)
- [x] Calendar view (month navigation, workout day highlights, detail panel)
- [x] Workout Templates (save/load routines, CRUD, use count tracking)
- [x] Streak Gamification (current/longest streak, total workout days)
- [x] Badge System (12 badges: streak milestones, workout counts, PRs)
- [x] Sidebar navigation with all new sections

## Prioritized Backlog
### P1 (Should Have)
- [ ] Stripe payment integration for Premium subscription ($9.99/month)
- [ ] Start workout from template (auto-populate workout from template)

### P2 (Nice to Have)
- [ ] Exercise images/videos
- [ ] Social features (share workouts)
- [ ] Push notifications / reminders
- [ ] Export workouts to CSV/PDF
- [ ] Rest timer during workout
- [ ] Body measurements tracking

## Next Tasks
1. Stripe payment for Premium tier ($9.99/month) - user deferred
2. Start workout from template flow
3. Exercise images
