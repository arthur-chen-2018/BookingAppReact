# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Multi-tier booking system with approval workflow. Customers book appointments through a public form, Super Users approve/reject requests, and Subcontractors accept/decline assigned appointments. Uses NestJS backend with SQLite, React frontends with Tailwind CSS.

## Development Setup

**Database:** SQLite (no Docker required)
```
cd backend
npx prisma generate
npx prisma migrate dev
npx prisma db seed
```

**Backend (Terminal 1):**
```
cd backend
npm run start:dev
```
Runs on http://localhost:3000, API docs at http://localhost:3000/api

**Frontends (Terminals 2-4):**
```
cd frontend/public-booking && npm run dev
cd frontend/staff-portal && npm run dev -- --port 5174
cd frontend/admin-portal && npm run dev -- --port 5175
```

**Database Management:**
- View data: `cd backend && npx prisma studio` (opens http://localhost:5555)
- Reset database: `cd backend && npx prisma migrate reset` (auto-reseeds)
- After schema changes: `npx prisma generate && npx prisma migrate dev`

**Test Credentials:**
- Super User: sarah.manager@booking.com / password123
- Subcontractor: john.tech@booking.com / password123
- Admin: admin@booking.com / password123

## Architecture

**Monorepo Structure:**
- `backend/` - NestJS API with Prisma ORM
- `frontend/public-booking/` - Customer booking form (no auth)
- `frontend/staff-portal/` - Dashboard for Subcontractors and Super Users
- `frontend/admin-portal/` - Management interface (shares staff portal code)

**Backend Modules:**
- `auth/` - JWT authentication with Passport.js
- `appointments/` - Core booking workflow with status transitions
- `users/` - User management across 4 roles
- `services/` - Service catalog
- `locations/` - Location management (1 subcontractor per location)
- `staff/` - Subcontractor assignments to locations
- `notifications/` - Email/SMS service (console logging in dev)
- `common/types/enums.ts` - TypeScript enums (SQLite stores as strings)
- `common/guards/` - JWT auth guard and role-based guards
- `common/decorators/` - @Roles() and @CurrentUser()

**Frontend Architecture:**
- React 18 with Vite for fast builds
- Tailwind CSS for styling
- React Hook Form + Zod for validation
- Axios for API calls
- Context API for auth state (staff/admin portals)
- No shared component library (each app is standalone)

## Key Business Logic

**Appointment Workflow:**
1. PENDING - Customer submitted, waiting for Super User
2. APPROVED - Super User approved, auto-assigned to location's subcontractor
3. CONFIRMED - Subcontractor accepted
4. DECLINED - Subcontractor declined (Super User must contact customer)
5. REJECTED - Super User rejected
6. COMPLETED - Service finished

**Role-Based Access:**
- CUSTOMER - Can only submit bookings (no login)
- SUBCONTRACTOR - View assigned appointments, accept/decline
- SUPER_USER - Approve/reject pending bookings, handle declined appointments
- ADMIN - Full access to all endpoints

**Important Constraints:**
- Customers cannot cancel/modify after booking (staff must do it)
- Each location has exactly 1 subcontractor
- Approval auto-assigns to location's subcontractor
- SQLite used for dev (schema uses strings not enums for compatibility)

## Database Schema Notes

**SQLite Compatibility:**
- Enums stored as strings in database
- TypeScript enums defined in `backend/src/common/types/enums.ts`
- JSON fields stored as strings (parse when needed)
- Arrays stored as comma-separated strings (e.g., Staff.specialties)

**Key Relationships:**
- User 1:1 Staff (for subcontractors)
- Staff N:1 Location
- Appointment N:1 Customer, Service, Location, Staff (optional)

**Seed Data:** 11 users, 4 locations, 6 services, 9 appointments in various states

## Common Tasks

**Add new API endpoint:**
1. Create DTO in module's dto/ folder
2. Add method to service
3. Add route to controller with proper guards (@UseGuards(JwtAuthGuard, RolesGuard) and @Roles())
4. Update Swagger tags if needed

**Modify database schema:**
1. Edit `backend/prisma/schema.prisma`
2. For enums: Use String type, add to `backend/src/common/types/enums.ts`
3. Run `npx prisma migrate dev --name description`
4. Update seed.ts if needed

**Kill port if in use (Windows):**
```
netstat -ano | findstr ":3000"
taskkill //F //PID [PID_NUMBER]
```

**Access patterns:**
- Public endpoints: No auth (services, locations, create appointment)
- Authenticated endpoints: JWT bearer token required
- Role-restricted endpoints: Use @Roles() decorator with guards

## Production Notes

- Switch to PostgreSQL by changing provider in schema.prisma
- Set proper JWT_SECRET in .env
- Configure real email/SMS providers (currently console only)
- Enable CORS for production domains
- Database file: `backend/dev.db` (SQLite, can be copied for backup)
