import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AppointmentStatus, UserRole } from '../common/types/enums';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class AppointmentsService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
  ) {}

  async create(createAppointmentDto: CreateAppointmentDto) {
    // Find or create customer
    let customer = await this.prisma.user.findUnique({
      where: { email: createAppointmentDto.email },
    });

    if (!customer) {
      customer = await this.prisma.user.create({
        data: {
          email: createAppointmentDto.email,
          firstName: createAppointmentDto.firstName,
          lastName: createAppointmentDto.lastName,
          phone: createAppointmentDto.phone,
          role: UserRole.CUSTOMER,
        },
      });
    }

    // Get service details
    const service = await this.prisma.service.findUnique({
      where: { id: createAppointmentDto.serviceId },
    });

    if (!service) {
      throw new NotFoundException('Service not found');
    }

    // Generate appointment number
    const date = new Date();
    const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');
    const count = await this.prisma.appointment.count({
      where: {
        appointmentNumber: {
          startsWith: `APT-${dateStr}`,
        },
      },
    });
    const appointmentNumber = `APT-${dateStr}-${String(count + 1).padStart(4, '0')}`;

    // Create appointment
    const appointment = await this.prisma.appointment.create({
      data: {
        appointmentNumber,
        customerId: customer.id,
        serviceId: createAppointmentDto.serviceId,
        locationId: createAppointmentDto.locationId,
        customerAddress: createAppointmentDto.customerAddress,
        customerCity: createAppointmentDto.customerCity,
        customerState: createAppointmentDto.customerState,
        customerZipCode: createAppointmentDto.customerZipCode,
        customerNotes: createAppointmentDto.customerNotes,
        scheduledDate: new Date(createAppointmentDto.scheduledDate),
        scheduledTime: createAppointmentDto.scheduledTime,
        duration: service.duration,
        status: AppointmentStatus.PENDING,
      },
      include: {
        customer: true,
        service: true,
        location: true,
      },
    });

    // Send notifications
    await this.notificationsService.notifyCustomerBookingReceived(appointment);
    await this.notificationsService.notifySuperUsersNewBooking(appointment);

    return appointment;
  }

  async findAll(status?: AppointmentStatus, locationId?: string) {
    return this.prisma.appointment.findMany({
      where: {
        ...(status && { status }),
        ...(locationId && { locationId }),
      },
      include: {
        customer: true,
        service: true,
        location: true,
        assignedStaff: {
          include: {
            user: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: {
        customer: true,
        service: true,
        location: true,
        assignedStaff: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    return appointment;
  }

  async approve(id: string, userId: string) {
    const appointment = await this.findOne(id);

    if (appointment.status !== AppointmentStatus.PENDING) {
      throw new BadRequestException('Appointment is not in pending status');
    }

    // Find subcontractor for this location
    const staff = await this.prisma.staff.findFirst({
      where: {
        locationId: appointment.locationId,
        isAvailable: true,
      },
      include: {
        user: true,
      },
    });

    if (!staff) {
      throw new NotFoundException('No available staff for this location');
    }

    const updated = await this.prisma.appointment.update({
      where: { id },
      data: {
        status: AppointmentStatus.APPROVED,
        assignedStaffId: staff.id,
        approvedAt: new Date(),
      },
      include: {
        customer: true,
        service: true,
        location: true,
        assignedStaff: {
          include: {
            user: true,
          },
        },
      },
    });

    // Notify subcontractor
    await this.notificationsService.notifySubcontractorAssignment(updated);

    return updated;
  }

  async reject(id: string, userId: string, reason: string) {
    const appointment = await this.findOne(id);

    if (appointment.status !== AppointmentStatus.PENDING) {
      throw new BadRequestException('Appointment is not in pending status');
    }

    const updated = await this.prisma.appointment.update({
      where: { id },
      data: {
        status: AppointmentStatus.REJECTED,
        declineReason: reason,
      },
      include: {
        customer: true,
        service: true,
        location: true,
      },
    });

    // Notify customer
    await this.notificationsService.notifyCustomerRejection(updated);

    return updated;
  }

  async accept(id: string, staffId: string) {
    const appointment = await this.findOne(id);

    if (appointment.status !== AppointmentStatus.APPROVED) {
      throw new BadRequestException('Appointment is not in approved status');
    }

    const updated = await this.prisma.appointment.update({
      where: { id },
      data: {
        status: AppointmentStatus.CONFIRMED,
        confirmedAt: new Date(),
      },
      include: {
        customer: true,
        service: true,
        location: true,
        assignedStaff: {
          include: {
            user: true,
          },
        },
      },
    });

    // Notify customer
    await this.notificationsService.notifyCustomerConfirmation(updated);

    return updated;
  }

  async decline(id: string, staffId: string, reason: string) {
    const appointment = await this.findOne(id);

    if (appointment.status !== AppointmentStatus.APPROVED) {
      throw new BadRequestException('Appointment is not in approved status');
    }

    const updated = await this.prisma.appointment.update({
      where: { id },
      data: {
        status: AppointmentStatus.DECLINED,
        declineReason: reason,
      },
      include: {
        customer: true,
        service: true,
        location: true,
        assignedStaff: {
          include: {
            user: true,
          },
        },
      },
    });

    // Notify super users
    await this.notificationsService.notifySuperUsersDeclined(updated);

    return updated;
  }

  async complete(id: string) {
    const appointment = await this.findOne(id);

    if (appointment.status !== AppointmentStatus.CONFIRMED) {
      throw new BadRequestException('Appointment is not in confirmed status');
    }

    return this.prisma.appointment.update({
      where: { id },
      data: {
        status: AppointmentStatus.COMPLETED,
        completedAt: new Date(),
      },
      include: {
        customer: true,
        service: true,
        location: true,
        assignedStaff: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  async getStaffAppointments(staffId: string, status?: AppointmentStatus) {
    return this.prisma.appointment.findMany({
      where: {
        assignedStaffId: staffId,
        ...(status && { status }),
      },
      include: {
        customer: true,
        service: true,
        location: true,
      },
      orderBy: {
        scheduledDate: 'asc',
      },
    });
  }
}
