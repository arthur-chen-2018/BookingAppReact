# Quick Start Guide (No Docker Required!)

Get the booking system running in **3 minutes** with **zero installation** - just Node.js!

## What You Need

✅ **Node.js 18+** - That's it! No Docker, no PostgreSQL installation needed.

The database is **SQLite** - a single file (`dev.db`) that gets created automatically.

---

## Super Quick Setup

### 1. Install All Dependencies

```bash
# From the root directory (D:\dev\React)
cd backend
npm install
cd ..
```

### 2. Install Frontend Dependencies

```bash
cd frontend/public-booking
npm install
cd ../staff-portal
npm install
cd ../admin-portal
npm install
cd ../..
```

### 3. Set Up Database (Creates dev.db file)

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
cd ..
```

**Done!** You should see:
- ✅ Database file created at `backend/dev.db`
- ✅ 11 users created
- ✅ 4 locations created
- ✅ 6 services created
- ✅ 9 appointments created

### 4. Start Everything

Open **4 separate terminal windows**:

**Terminal 1 - Backend API:**
```bash
cd backend
npm run start:dev
```
Wait for: `🚀 Application is running on: http://localhost:3000`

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

---

## Access the Applications

- 🌐 **Public Booking**: http://localhost:5173
- 👥 **Staff Portal**: http://localhost:5174
- ⚙️ **Admin Portal**: http://localhost:5175
- 📚 **API Docs**: http://localhost:3000/api
- 🗄️ **Database Viewer**: Run `cd backend && npx prisma studio` → http://localhost:5555

---

## Test the Complete Workflow

### Step 1: Customer Books Appointment

1. Go to http://localhost:5173
2. Fill out the booking form:
   - Service: "Site Inspection"
   - Location: "North District"
   - Date: Tomorrow's date
   - Time: "10:00"
   - Your name, email, phone
   - Service address
3. Click "Submit Booking Request"
4. ✅ Success! Check Terminal 1 (backend) for the email notification

### Step 2: Super User Approves

1. Go to http://localhost:5174
2. Login:
   - Email: `sarah.manager@booking.com`
   - Password: `password123`
3. You'll see the pending booking
4. Click **"Approve"**
5. ✅ Check Terminal 1 - notification sent to subcontractor

### Step 3: Subcontractor Accepts

1. Logout (top right)
2. Login as subcontractor:
   - Email: `john.tech@booking.com`
   - Password: `password123`
3. See the assigned appointment
4. Click **"Accept"**
5. ✅ Check Terminal 1 - customer confirmation sent!

---

## View Your Database

Want to see all the data visually?

```bash
cd backend
npx prisma studio
```

Opens at http://localhost:5555 - browse all tables, edit data, run queries!

---

## All Test Accounts

**Admin:**
- `admin@booking.com` / `password123`

**Super Users (Approvers):**
- `sarah.manager@booking.com` / `password123`
- `mike.supervisor@booking.com` / `password123`

**Subcontractors (Field Workers):**
- `john.tech@booking.com` / `password123` - North District
- `emma.tech@booking.com` / `password123` - South District
- `david.tech@booking.com` / `password123` - East District
- `lisa.tech@booking.com` / `password123` - West District

---

## Common Tasks

### Reset Database (Delete all data and re-seed)
```bash
cd backend
npx prisma migrate reset
```
Automatically re-seeds with test data.

### Add More Test Data
Just run the seed again:
```bash
cd backend
npx prisma db seed
```

### View Logs
All notifications appear in **Terminal 1** (backend console)

### Stop Everything
- Press `Ctrl+C` in each terminal window
- Database file (`dev.db`) persists - your data is saved!

---

## Where Is Everything?

```
D:\dev\React\
├── backend\
│   ├── dev.db              ← Your SQLite database (created automatically)
│   ├── src\                ← Backend code
│   └── prisma\
│       ├── schema.prisma   ← Database schema
│       └── seed.ts         ← Test data
│
├── frontend\
│   ├── public-booking\     ← Customer booking form
│   ├── staff-portal\       ← Staff dashboard
│   └── admin-portal\       ← Admin panel
│
└── README.md              ← Full documentation
```

---

## Troubleshooting

### "Port already in use"
**Backend (3000):**
- Change `PORT=3000` to `PORT=3001` in `backend/.env`

**Frontend:**
- Already configured: 5173, 5174, 5175

### "Cannot find module"
```bash
cd backend
npm install
npx prisma generate
```

### "Database locked"
- Close Prisma Studio if running
- Only one process can write to SQLite at a time

### Start Fresh
```bash
cd backend
rm dev.db
npx prisma migrate dev --name init
npx prisma db seed
```

---

## Production Note

SQLite is **perfect for development and small deployments** (1-100 concurrent users).

For production with many users, consider PostgreSQL:
1. Change `provider = "sqlite"` to `provider = "postgresql"` in `backend/prisma/schema.prisma`
2. Update `DATABASE_URL` in `backend/.env`
3. Run migrations again

---

## What's Next?

✅ Explore the API: http://localhost:3000/api
✅ Read the full README.md for deployment info
✅ Check REQUIREMENTS.md for business logic
✅ Modify code and see hot reload!
✅ View all data in Prisma Studio

---

**That's it! No Docker, no complex setup. Just Node.js and you're running! 🚀**
