import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Patch,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { AppointmentStatus, UserRole } from '../common/types/enums';

@ApiTags('appointments')
@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  @ApiOperation({ summary: 'Create new appointment (public - no auth)' })
  create(@Body() createAppointmentDto: CreateAppointmentDto) {
    return this.appointmentsService.create(createAppointmentDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPER_USER)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all appointments' })
  @ApiQuery({ name: 'status', required: false, enum: AppointmentStatus })
  @ApiQuery({ name: 'locationId', required: false })
  findAll(
    @Query('status') status?: AppointmentStatus,
    @Query('locationId') locationId?: string,
  ) {
    return this.appointmentsService.findAll(status, locationId);
  }

  @Get('my-appointments')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUBCONTRACTOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get subcontractor appointments' })
  @ApiQuery({ name: 'status', required: false, enum: AppointmentStatus })
  getMyAppointments(
    @CurrentUser() user: any,
    @Query('status') status?: AppointmentStatus,
  ) {
    return this.appointmentsService.getStaffAppointments(user.staff.id, status);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get appointment by ID' })
  findOne(@Param('id') id: string) {
    return this.appointmentsService.findOne(id);
  }

  @Patch(':id/approve')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_USER, UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Approve appointment (Super User)' })
  approve(@Param('id') id: string, @CurrentUser() user: any) {
    return this.appointmentsService.approve(id, user.id);
  }

  @Patch(':id/reject')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_USER, UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Reject appointment (Super User)' })
  reject(
    @Param('id') id: string,
    @Body('reason') reason: string,
    @CurrentUser() user: any,
  ) {
    return this.appointmentsService.reject(id, user.id, reason);
  }

  @Patch(':id/accept')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUBCONTRACTOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Accept appointment (Subcontractor)' })
  accept(@Param('id') id: string, @CurrentUser() user: any) {
    return this.appointmentsService.accept(id, user.staff.id);
  }

  @Patch(':id/decline')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUBCONTRACTOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Decline appointment (Subcontractor)' })
  decline(
    @Param('id') id: string,
    @Body('reason') reason: string,
    @CurrentUser() user: any,
  ) {
    return this.appointmentsService.decline(id, user.staff.id, reason);
  }

  @Patch(':id/complete')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUBCONTRACTOR, UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mark appointment as completed' })
  complete(@Param('id') id: string) {
    return this.appointmentsService.complete(id);
  }
}
