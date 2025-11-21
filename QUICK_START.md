# Quick Start Guide

Get the booking system up and running in 5 minutes!

## Prerequisites

✅ Node.js 18+ installed
✅ Docker Desktop installed and running
✅ Git installed

## Setup Steps

### 1. Start Docker (if not already running)

Open Docker Desktop and wait for it to start.

### 2. Install All Dependencies

```bash
# From the root directory (D:\dev\React)
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 4. Install Frontend Dependencies

```bash
cd frontend/public-booking && npm install
cd ../staff-portal && npm install
cd ../admin-portal && npm install
cd ../..
```

### 5. Start Database

```bash
docker-compose up -d
```

Wait 10 seconds for PostgreSQL to initialize.

### 6. Set Up Database

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
cd ..
```

### 7. Start All Applications

Open **4 separate terminal windows** and run:

**Terminal 1 - Backend API:**
```bash
cd backend
npm run start:dev
```

**Terminal 2 - Public Booking:**
```bash
cd frontend/public-booking
npm run dev
```

**Terminal 3 - Staff Portal:**
```bash
cd frontend/staff-portal
npm run dev -- --port 5174
```

**Terminal 4 - Admin Portal:**
```bash
cd frontend/admin-portal
npm run dev -- --port 5175
```

## Access the Applications

Once all services are running:

- 🌐 **Public Booking**: http://localhost:5173
- 👥 **Staff Portal**: http://localhost:5174
- ⚙️ **Admin Portal**: http://localhost:5175
- 📚 **API Docs**: http://localhost:3000/api

## Test the Workflow

### Step 1: Book an Appointment (Customer)

1. Go to http://localhost:5173
2. Fill out the booking form
3. Submit - you'll see a success message

### Step 2: Approve Booking (Super User)

1. Go to http://localhost:5174
2. Login with:
   - Email: `sarah.manager@booking.com`
   - Password: `password123`
3. Click "Approve" on the pending booking
4. Watch the console - you'll see notification sent to subcontractor

### Step 3: Accept Appointment (Subcontractor)

1. Logout, then login with:
   - Email: `john.tech@booking.com`
   - Password: `password123`
2. See the assigned appointment
3. Click "Accept"
4. Watch the console - customer is notified

## Quick Tips

### View Database
```bash
cd backend
npx prisma studio
```
Opens visual database browser at http://localhost:5555

### Reset Database
```bash
cd backend
npx prisma migrate reset
```
This will delete all data and re-seed with test data.

### Stop Everything
```bash
# Stop Docker containers
docker-compose down

# Stop running terminals with Ctrl+C
```

## Troubleshooting

### "Port already in use"
- Backend (3000): Change `PORT` in `backend/.env`
- Frontend: Specified in run commands

### "Database connection failed"
```bash
docker ps  # Check if postgres is running
docker-compose up -d  # Restart if needed
```

### "Prisma Client not generated"
```bash
cd backend
npx prisma generate
```

## Next Steps

✅ Explore the API at http://localhost:3000/api
✅ Read full README.md for deployment info
✅ Check REQUIREMENTS.md for business logic
✅ Modify code and see hot reload in action!

---

**Happy coding! 🚀**
