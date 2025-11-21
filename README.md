# Booking System - Multi-Tier Appointment Management

A modern, full-stack booking system with approval workflows built with NestJS, React, PostgreSQL, and Tailwind CSS.

## Features

- **Public Booking**: Frictionless appointment booking (no authentication required)
- **Multi-Tier Approval**: Super User approval → Subcontractor acceptance workflow
- **Role-Based Access Control**: 4 user types (Customer, Subcontractor, Super User, Admin)
- **Real-Time Notifications**: Email/SMS notifications (console logging in dev)
- **Clean Modern UI**: Built with React, Vite, and Tailwind CSS
- **Type-Safe**: Full TypeScript implementation
- **RESTful API**: Swagger/OpenAPI documentation included

## Technology Stack

### Backend
- **NestJS** - TypeScript-first Node.js framework
- **Prisma** - Next-generation ORM for PostgreSQL
- **PostgreSQL** - Relational database
- **JWT** - Authentication & authorization
- **Swagger** - API documentation

### Frontend
- **React 18** - UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form validation
- **Axios** - HTTP client
- **TypeScript** - Type safety

### Infrastructure
- **Docker Compose** - Local development environment
- **Redis** - Caching and session management

## Project Structure

```
booking-system/
├── backend/                    # NestJS API
│   ├── src/
│   │   ├── auth/              # Authentication module
│   │   ├── appointments/      # Appointment management
│   │   ├── users/             # User management
│   │   ├── services/          # Service catalog
│   │   ├── locations/         # Location management
│   │   ├── staff/             # Staff/subcontractor management
│   │   ├── notifications/     # Email/SMS notifications
│   │   ├── common/            # Guards, decorators, etc.
│   │   └── prisma/            # Prisma service
│   └── prisma/
│       ├── schema.prisma      # Database schema
│       └── seed.ts            # Test data seeder
│
├── frontend/
│   ├── public-booking/        # Customer booking interface
│   ├── staff-portal/          # Staff dashboard
│   └── admin-portal/          # Admin management portal
│
├── docker-compose.yml         # PostgreSQL & Redis
└── package.json               # Root scripts

```

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Docker Desktop (for PostgreSQL and Redis)
- Git

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies (all 3 apps)
cd ../frontend/public-booking && npm install
cd ../staff-portal && npm install
cd ../admin-portal && npm install
cd ../..
```

### 2. Start Database

```bash
# Start PostgreSQL and Redis
docker-compose up -d

# Verify containers are running
docker ps
```

You should see `booking-postgres` and `booking-redis` containers running.

### 3. Set Up Database

```bash
cd backend

# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed test data
npx prisma db seed
```

### 4. Start All Services

From the root directory:

```bash
# Option 1: Start everything with one command (requires concurrently)
npm run dev

# Option 2: Start each service individually (in separate terminals)
# Terminal 1 - Backend
cd backend && npm run start:dev

# Terminal 2 - Public Booking
cd frontend/public-booking && npm run dev

# Terminal 3 - Staff Portal
cd frontend/staff-portal && npm run dev -- --port 5174

# Terminal 4 - Admin Portal
cd frontend/admin-portal && npm run dev -- --port 5175
```

### 5. Access the Applications

- **Public Booking**: http://localhost:5173
- **Staff Portal**: http://localhost:5174
- **Admin Portal**: http://localhost:5175
- **API Backend**: http://localhost:3000
- **API Docs (Swagger)**: http://localhost:3000/api
- **Prisma Studio**: `cd backend && npx prisma studio` → http://localhost:5555

## Test Credentials

The seed script creates the following test accounts:

### Admin
- Email: `admin@booking.com`
- Password: `password123`
- Role: Full system access

### Super User (Approver)
- Email: `sarah.manager@booking.com`
- Password: `password123`
- Role: Approve/reject booking requests

### Subcontractor (Field Worker)
- Email: `john.tech@booking.com`
- Password: `password123`
- Location: North District
- Role: Accept/decline assigned appointments

### Alternative Subcontractors
- `emma.tech@booking.com` - South District
- `david.tech@booking.com` - East District
- `lisa.tech@booking.com` - West District

## Workflow Demo

### 1. Customer Books Appointment

1. Visit http://localhost:5173
2. Fill out the booking form:
   - Select a service (e.g., "Site Inspection")
   - Choose a location (e.g., "North District")
   - Pick a date and time
   - Enter contact details
   - Provide service address
3. Submit booking request
4. Check backend console for email notification

### 2. Super User Approves

1. Visit http://localhost:5174
2. Login as `sarah.manager@booking.com`
3. See pending booking request
4. Click "Approve"
5. System automatically assigns to location's subcontractor
6. Check console for notification to subcontractor

### 3. Subcontractor Responds

1. Login as `john.tech@booking.com` at http://localhost:5174
2. See assigned appointment
3. Click "Accept" or "Decline" (with reason)
4. If declined, Super User is notified to reschedule

### 4. View in Prisma Studio

```bash
cd backend
npx prisma studio
```

Browse all data in a visual interface at http://localhost:5555

## API Documentation

Once the backend is running, access interactive API documentation at:

**http://localhost:3000/api**

### Key Endpoints

#### Public (No Auth Required)
- `POST /appointments` - Create booking
- `GET /services` - List available services
- `GET /locations` - List available locations

#### Authenticated
- `POST /auth/login` - Login
- `GET /auth/me` - Get current user
- `GET /appointments` - List appointments (Super User)
- `GET /appointments/my-appointments` - List my appointments (Subcontractor)
- `PATCH /appointments/:id/approve` - Approve appointment (Super User)
- `PATCH /appointments/:id/reject` - Reject appointment (Super User)
- `PATCH /appointments/:id/accept` - Accept appointment (Subcontractor)
- `PATCH /appointments/:id/decline` - Decline appointment (Subcontractor)

## Database Schema

### Core Models

- **User**: Email, password, role (CUSTOMER, SUBCONTRACTOR, SUPER_USER, ADMIN)
- **Staff**: Links users to locations with specialties
- **Location**: Service areas with assigned subcontractors
- **Service**: Available services with pricing and duration
- **Appointment**: Booking with status workflow
- **AuditLog**: Complete audit trail

### Appointment Status Flow

```
PENDING → APPROVED → CONFIRMED → COMPLETED
    ↓         ↓
REJECTED  DECLINED
```

## Development

### Backend Development

```bash
cd backend

# Start in watch mode
npm run start:dev

# Run linting
npm run lint

# Run tests
npm run test

# View database
npx prisma studio
```

### Frontend Development

Each frontend app runs independently:

```bash
cd frontend/public-booking  # or staff-portal, admin-portal
npm run dev
```

### Database Management

```bash
cd backend

# Create a new migration
npx prisma migrate dev --name description_of_changes

# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# Re-seed database
npx prisma db seed

# Generate Prisma Client after schema changes
npx prisma generate
```

## Environment Variables

### Backend (.env)

```env
DATABASE_URL="postgresql://booking_user:booking_pass@localhost:5432/booking_db?schema=public"
JWT_SECRET=dev-secret-key-12345-change-in-production
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173,http://localhost:5174,http://localhost:5175
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000
```

## Sample Data

The seed script creates:

- **1 Admin User**
- **2 Super Users**
- **4 Subcontractors** (1 per location)
- **4 Customers**
- **4 Locations** (North, South, East, West districts)
- **6 Services** (Inspection, Maintenance, Installation, etc.)
- **9 Appointments** in various states (pending, approved, confirmed, declined, completed)

All users have password: `password123`

## Troubleshooting

### Database Connection Issues

```bash
# Check if PostgreSQL is running
docker ps

# View PostgreSQL logs
docker logs booking-postgres

# Restart database
docker-compose down
docker-compose up -d
```

### Port Already in Use

```bash
# Check what's using a port (e.g., 3000)
# Windows
netstat -ano | findstr :3000

# Linux/Mac
lsof -i :3000

# Kill the process or change port in .env
```

### Prisma Client Not Generated

```bash
cd backend
npx prisma generate
```

### Frontend Build Errors

```bash
# Clear node_modules and reinstall
cd frontend/public-booking  # or staff-portal, admin-portal
rm -rf node_modules
npm install
```

## Production Deployment

### Backend

1. Set production environment variables
2. Build: `npm run build`
3. Run migrations: `npx prisma migrate deploy`
4. Start: `npm run start:prod`

### Frontend

Each app can be deployed separately:

```bash
cd frontend/public-booking  # or staff-portal, admin-portal
npm run build
# Deploy dist/ folder to your hosting service
```

### Recommended Hosting

- **Backend**: AWS Elastic Beanstalk, Heroku, or DigitalOcean
- **Database**: AWS RDS PostgreSQL
- **Frontend**: Vercel, Netlify, or AWS S3 + CloudFront

## Security Considerations

- Change `JWT_SECRET` in production
- Use HTTPS in production
- Configure CORS properly for production domains
- Enable rate limiting
- Implement proper input validation
- Use environment-specific credentials

## License

MIT

## Support

For issues or questions, please check:

1. API documentation at `/api`
2. Prisma Studio for database inspection
3. Backend console for detailed logs
4. Browser DevTools for frontend debugging

---

**Built with ❤️ using NestJS, React, and PostgreSQL**
