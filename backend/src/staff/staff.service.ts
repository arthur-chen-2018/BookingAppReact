import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StaffService {
  constructor(private prisma: PrismaService) {}

  async findAll(locationId?: string) {
    return this.prisma.staff.findMany({
      where: locationId ? { locationId } : undefined,
      include: {
        user: true,
        location: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.staff.findUnique({
      where: { id },
      include: {
        user: true,
        location: true,
      },
    });
  }

  async findByUserId(userId: string) {
    return this.prisma.staff.findUnique({
      where: { userId },
      include: {
        location: true,
      },
    });
  }
}
