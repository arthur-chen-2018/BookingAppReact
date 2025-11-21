import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data
  console.log('🧹 Clearing existing data...');
  await prisma.auditLog.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.staff.deleteMany();
  await prisma.service.deleteMany();
  await prisma.location.deleteMany();
  await prisma.user.deleteMany();
  await prisma.systemConfig.deleteMany();

  // ========================================
  // 1. Create Users
  // ========================================
  console.log('👥 Creating users...');

  const hashedPassword = await bcrypt.hash('password123', 10);

  // Admin user
  const admin = await prisma.user.create({
    data: {
      email: 'admin@booking.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      phone: '+1-555-0001',
      role: 'ADMIN',
    },
  });

  // Super Users
  const superUser1 = await prisma.user.create({
    data: {
      email: 'sarah.manager@booking.com',
      password: hashedPassword,
      firstName: 'Sarah',
      lastName: 'Manager',
      phone: '+1-555-0002',
      role: 'SUPER_USER',
    },
  });

  const superUser2 = await prisma.user.create({
    data: {
      email: 'mike.supervisor@booking.com',
      password: hashedPassword,
      firstName: 'Mike',
      lastName: 'Supervisor',
      phone: '+1-555-0003',
      role: 'SUPER_USER',
    },
  });

  // Subcontractors
  const subcontractor1 = await prisma.user.create({
    data: {
      email: 'john.tech@booking.com',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Smith',
      phone: '+1-555-1001',
      role: 'SUBCONTRACTOR',
    },
  });

  const subcontractor2 = await prisma.user.create({
    data: {
      email: 'emma.tech@booking.com',
      password: hashedPassword,
      firstName: 'Emma',
      lastName: 'Johnson',
      phone: '+1-555-1002',
      role: 'SUBCONTRACTOR',
    },
  });

  const subcontractor3 = await prisma.user.create({
    data: {
      email: 'david.tech@booking.com',
      password: hashedPassword,
      firstName: 'David',
      lastName: 'Williams',
      phone: '+1-555-1003',
      role: 'SUBCONTRACTOR',
    },
  });

  const subcontractor4 = await prisma.user.create({
    data: {
      email: 'lisa.tech@booking.com',
      password: hashedPassword,
      firstName: 'Lisa',
      lastName: 'Brown',
      phone: '+1-555-1004',
      role: 'SUBCONTRACTOR',
    },
  });

  // Customers (no password - they don't log in)
  const customer1 = await prisma.user.create({
    data: {
      email: 'alice.customer@example.com',
      firstName: 'Alice',
      lastName: 'Cooper',
      phone: '+1-555-2001',
      role: 'CUSTOMER',
    },
  });

  const customer2 = await prisma.user.create({
    data: {
      email: 'bob.customer@example.com',
      firstName: 'Bob',
      lastName: 'Davis',
      phone: '+1-555-2002',
      role: 'CUSTOMER',
    },
  });

  const customer3 = await prisma.user.create({
    data: {
      email: 'carol.customer@example.com',
      firstName: 'Carol',
      lastName: 'Evans',
      phone: '+1-555-2003',
      role: 'CUSTOMER',
    },
  });

  const customer4 = await prisma.user.create({
    data: {
      email: 'daniel.customer@example.com',
      firstName: 'Daniel',
      lastName: 'Foster',
      phone: '+1-555-2004',
      role: 'CUSTOMER',
    },
  });

  console.log(`✅ Created ${await prisma.user.count()} users`);

  // ========================================
  // 2. Create Locations
  // ========================================
  console.log('📍 Creating locations...');

  const locationNorth = await prisma.location.create({
    data: {
      name: 'North District',
      address: '123 Main Street',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62701',
      phone: '+1-555-3001',
      email: 'north@booking.com',
    },
  });

  const locationSouth = await prisma.location.create({
    data: {
      name: 'South District',
      address: '456 Oak Avenue',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62702',
      phone: '+1-555-3002',
      email: 'south@booking.com',
    },
  });

  const locationEast = await prisma.location.create({
    data: {
      name: 'East District',
      address: '789 Elm Boulevard',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62703',
      phone: '+1-555-3003',
      email: 'east@booking.com',
    },
  });

  const locationWest = await prisma.location.create({
    data: {
      name: 'West District',
      address: '321 Pine Road',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62704',
      phone: '+1-555-3004',
      email: 'west@booking.com',
    },
  });

  console.log(`✅ Created ${await prisma.location.count()} locations`);

  // ========================================
  // 3. Create Staff (Link Subcontractors to Locations)
  // ========================================
  console.log('👷 Creating staff assignments...');

  const staff1 = await prisma.staff.create({
    data: {
      userId: subcontractor1.id,
      locationId: locationNorth.id,
      specialties: 'Site Inspection, Maintenance, Consultation',
      isAvailable: true,
    },
  });

  const staff2 = await prisma.staff.create({
    data: {
      userId: subcontractor2.id,
      locationId: locationSouth.id,
      specialties: 'Site Inspection, Installation, Repair',
      isAvailable: true,
    },
  });

  const staff3 = await prisma.staff.create({
    data: {
      userId: subcontractor3.id,
      locationId: locationEast.id,
      specialties: 'Maintenance, Repair, Emergency Service',
      isAvailable: true,
    },
  });

  const staff4 = await prisma.staff.create({
    data: {
      userId: subcontractor4.id,
      locationId: locationWest.id,
      specialties: 'Installation, Consultation, Training',
      isAvailable: true,
    },
  });

  console.log(`✅ Created ${await prisma.staff.count()} staff assignments`);

  // ========================================
  // 4. Create Services
  // ========================================
  console.log('🛠️  Creating services...');

  const serviceInspection = await prisma.service.create({
    data: {
      name: 'Site Inspection',
      description: 'Comprehensive site inspection and assessment',
      duration: 60,
      price: 150.0,
      isActive: true,
    },
  });

  const serviceMaintenance = await prisma.service.create({
    data: {
      name: 'Maintenance Service',
      description: 'Regular maintenance and preventive care',
      duration: 90,
      price: 200.0,
      isActive: true,
    },
  });

  const serviceInstallation = await prisma.service.create({
    data: {
      name: 'Installation',
      description: 'Professional installation service',
      duration: 120,
      price: 350.0,
      isActive: true,
    },
  });

  const serviceRepair = await prisma.service.create({
    data: {
      name: 'Repair Service',
      description: 'Expert repair and troubleshooting',
      duration: 75,
      price: 175.0,
      isActive: true,
    },
  });

  const serviceConsultation = await prisma.service.create({
    data: {
      name: 'Consultation',
      description: 'Professional consultation and planning',
      duration: 45,
      price: 100.0,
      isActive: true,
    },
  });

  const serviceEmergency = await prisma.service.create({
    data: {
      name: 'Emergency Service',
      description: '24/7 emergency response service',
      duration: 60,
      price: 300.0,
      isActive: true,
    },
  });

  console.log(`✅ Created ${await prisma.service.count()} services`);

  // ========================================
  // 5. Create Appointments (Various States)
  // ========================================
  console.log('📅 Creating appointments...');

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);

  const nextMonth = new Date();
  nextMonth.setMonth(nextMonth.getMonth() + 1);

  // PENDING - Waiting for Super User approval
  await prisma.appointment.create({
    data: {
      appointmentNumber: 'APT-20251120-0001',
      customerId: customer1.id,
      serviceId: serviceInspection.id,
      locationId: locationNorth.id,
      customerAddress: '111 Customer Lane',
      customerCity: 'Springfield',
      customerState: 'IL',
      customerZipCode: '62701',
      customerNotes: 'Please call before arrival',
      scheduledDate: tomorrow,
      scheduledTime: '09:00',
      duration: 60,
      status: 'PENDING',
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentNumber: 'APT-20251120-0002',
      customerId: customer2.id,
      serviceId: serviceMaintenance.id,
      locationId: locationSouth.id,
      customerAddress: '222 Customer Street',
      customerCity: 'Springfield',
      customerState: 'IL',
      customerZipCode: '62702',
      scheduledDate: tomorrow,
      scheduledTime: '14:00',
      duration: 90,
      status: 'PENDING',
    },
  });

  // APPROVED - Waiting for Subcontractor acceptance
  await prisma.appointment.create({
    data: {
      appointmentNumber: 'APT-20251120-0003',
      customerId: customer3.id,
      serviceId: serviceRepair.id,
      locationId: locationEast.id,
      assignedStaffId: staff3.id,
      customerAddress: '333 Customer Avenue',
      customerCity: 'Springfield',
      customerState: 'IL',
      customerZipCode: '62703',
      customerNotes: 'Garage door needs fixing',
      scheduledDate: nextWeek,
      scheduledTime: '10:30',
      duration: 75,
      status: 'APPROVED',
      approvedAt: new Date(),
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentNumber: 'APT-20251120-0004',
      customerId: customer4.id,
      serviceId: serviceInstallation.id,
      locationId: locationWest.id,
      assignedStaffId: staff4.id,
      customerAddress: '444 Customer Boulevard',
      customerCity: 'Springfield',
      customerState: 'IL',
      customerZipCode: '62704',
      scheduledDate: nextWeek,
      scheduledTime: '13:00',
      duration: 120,
      status: 'APPROVED',
      approvedAt: new Date(),
    },
  });

  // CONFIRMED - Accepted by Subcontractor
  await prisma.appointment.create({
    data: {
      appointmentNumber: 'APT-20251120-0005',
      customerId: customer1.id,
      serviceId: serviceConsultation.id,
      locationId: locationNorth.id,
      assignedStaffId: staff1.id,
      customerAddress: '111 Customer Lane',
      customerCity: 'Springfield',
      customerState: 'IL',
      customerZipCode: '62701',
      scheduledDate: nextWeek,
      scheduledTime: '15:00',
      duration: 45,
      status: 'CONFIRMED',
      approvedAt: new Date(),
      confirmedAt: new Date(),
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentNumber: 'APT-20251120-0006',
      customerId: customer2.id,
      serviceId: serviceInspection.id,
      locationId: locationSouth.id,
      assignedStaffId: staff2.id,
      customerAddress: '222 Customer Street',
      customerCity: 'Springfield',
      customerState: 'IL',
      customerZipCode: '62702',
      customerNotes: 'First-time customer',
      scheduledDate: nextMonth,
      scheduledTime: '09:00',
      duration: 60,
      status: 'CONFIRMED',
      approvedAt: new Date(),
      confirmedAt: new Date(),
    },
  });

  // DECLINED - Subcontractor declined
  await prisma.appointment.create({
    data: {
      appointmentNumber: 'APT-20251120-0007',
      customerId: customer3.id,
      serviceId: serviceMaintenance.id,
      locationId: locationNorth.id,
      assignedStaffId: staff1.id,
      customerAddress: '333 Customer Avenue',
      customerCity: 'Springfield',
      customerState: 'IL',
      customerZipCode: '62703',
      scheduledDate: tomorrow,
      scheduledTime: '11:00',
      duration: 90,
      status: 'DECLINED',
      approvedAt: new Date(),
      declineReason: 'Already fully booked for this day',
    },
  });

  // REJECTED - Super User rejected
  await prisma.appointment.create({
    data: {
      appointmentNumber: 'APT-20251120-0008',
      customerId: customer4.id,
      serviceId: serviceEmergency.id,
      locationId: locationWest.id,
      customerAddress: '444 Customer Boulevard',
      customerCity: 'Springfield',
      customerState: 'IL',
      customerZipCode: '62704',
      scheduledDate: tomorrow,
      scheduledTime: '08:00',
      duration: 60,
      status: 'REJECTED',
      declineReason: 'Service not available in this location',
    },
  });

  // COMPLETED
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  await prisma.appointment.create({
    data: {
      appointmentNumber: 'APT-20251119-0001',
      customerId: customer1.id,
      serviceId: serviceRepair.id,
      locationId: locationEast.id,
      assignedStaffId: staff3.id,
      customerAddress: '111 Customer Lane',
      customerCity: 'Springfield',
      customerState: 'IL',
      customerZipCode: '62701',
      scheduledDate: yesterday,
      scheduledTime: '14:00',
      duration: 75,
      status: 'COMPLETED',
      approvedAt: new Date(yesterday.getTime() - 86400000 * 2),
      confirmedAt: new Date(yesterday.getTime() - 86400000),
      completedAt: yesterday,
    },
  });

  console.log(`✅ Created ${await prisma.appointment.count()} appointments`);

  // ========================================
  // 6. Create System Configuration
  // ========================================
  console.log('⚙️  Creating system configuration...');

  await prisma.systemConfig.createMany({
    data: [
      {
        key: 'MIN_ADVANCE_BOOKING_HOURS',
        value: '24',
        description: 'Minimum hours in advance for booking',
      },
      {
        key: 'MAX_BOOKING_DAYS',
        value: '90',
        description: 'Maximum days ahead for booking',
      },
      {
        key: 'BUFFER_TIME_MINUTES',
        value: '30',
        description: 'Buffer time between appointments in minutes',
      },
      {
        key: 'BUSINESS_HOURS_START',
        value: '08:00',
        description: 'Business day start time',
      },
      {
        key: 'BUSINESS_HOURS_END',
        value: '18:00',
        description: 'Business day end time',
      },
      {
        key: 'ENABLE_SMS_NOTIFICATIONS',
        value: 'false',
        description: 'Enable SMS notifications',
      },
      {
        key: 'ENABLE_EMAIL_NOTIFICATIONS',
        value: 'true',
        description: 'Enable email notifications',
      },
    ],
  });

  console.log(`✅ Created ${await prisma.systemConfig.count()} configuration items`);

  // ========================================
  // Summary
  // ========================================
  console.log('\n✨ Database seeded successfully!');
  console.log('\n📊 Summary:');
  console.log(`   • Users: ${await prisma.user.count()}`);
  console.log(`     - Admins: 1`);
  console.log(`     - Super Users: 2`);
  console.log(`     - Subcontractors: 4`);
  console.log(`     - Customers: 4`);
  console.log(`   • Locations: ${await prisma.location.count()}`);
  console.log(`   • Services: ${await prisma.service.count()}`);
  console.log(`   • Appointments: ${await prisma.appointment.count()}`);
  console.log(`   • System Config: ${await prisma.systemConfig.count()}`);
  console.log('\n🔐 Login Credentials:');
  console.log('   Admin:');
  console.log('     Email: admin@booking.com');
  console.log('     Password: password123');
  console.log('   Super User:');
  console.log('     Email: sarah.manager@booking.com');
  console.log('     Password: password123');
  console.log('   Subcontractor:');
  console.log('     Email: john.tech@booking.com');
  console.log('     Password: password123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
