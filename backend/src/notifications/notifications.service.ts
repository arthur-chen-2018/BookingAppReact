import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class NotificationsService {
  constructor(private config: ConfigService) {}

  async notifyCustomerBookingReceived(appointment: any) {
    console.log('\n📧 EMAIL NOTIFICATION:');
    console.log('To:', appointment.customer.email);
    console.log('Subject: Booking Request Received');
    console.log('---');
    console.log(`Hi ${appointment.customer.firstName},`);
    console.log(`\nYour booking request has been received!`);
    console.log(`Appointment #: ${appointment.appointmentNumber}`);
    console.log(`Service: ${appointment.service.name}`);
    console.log(`Scheduled: ${appointment.scheduledDate} at ${appointment.scheduledTime}`);
    console.log(`\nWe will review your request and get back to you shortly.`);
    console.log('---\n');
  }

  async notifySuperUsersNewBooking(appointment: any) {
    console.log('\n🔔 SUPER USER NOTIFICATION:');
    console.log('Subject: New Booking Request Pending Approval');
    console.log('---');
    console.log(`New booking request from ${appointment.customer.firstName} ${appointment.customer.lastName}`);
    console.log(`Appointment #: ${appointment.appointmentNumber}`);
    console.log(`Service: ${appointment.service.name}`);
    console.log(`Location: ${appointment.location.name}`);
    console.log(`Scheduled: ${appointment.scheduledDate} at ${appointment.scheduledTime}`);
    console.log(`\nAction Required: Please review and approve/reject this booking.`);
    console.log('---\n');
  }

  async notifySubcontractorAssignment(appointment: any) {
    console.log('\n📧 EMAIL NOTIFICATION:');
    console.log('To:', appointment.assignedStaff.user.email);
    console.log('Subject: New Appointment Assigned');
    console.log('---');
    console.log(`Hi ${appointment.assignedStaff.user.firstName},`);
    console.log(`\nYou have been assigned a new appointment:`);
    console.log(`Appointment #: ${appointment.appointmentNumber}`);
    console.log(`Service: ${appointment.service.name}`);
    console.log(`Customer: ${appointment.customer.firstName} ${appointment.customer.lastName}`);
    console.log(`Phone: ${appointment.customer.phone}`);
    console.log(`Address: ${appointment.customerAddress}, ${appointment.customerCity}, ${appointment.customerState}`);
    console.log(`Scheduled: ${appointment.scheduledDate} at ${appointment.scheduledTime}`);
    console.log(`\nPlease log in to accept or decline this appointment.`);
    console.log('---\n');
  }

  async notifyCustomerConfirmation(appointment: any) {
    console.log('\n📧 EMAIL NOTIFICATION:');
    console.log('To:', appointment.customer.email);
    console.log('Subject: Appointment Confirmed!');
    console.log('---');
    console.log(`Hi ${appointment.customer.firstName},`);
    console.log(`\nGreat news! Your appointment has been confirmed.`);
    console.log(`Appointment #: ${appointment.appointmentNumber}`);
    console.log(`Service: ${appointment.service.name}`);
    console.log(`Technician: ${appointment.assignedStaff.user.firstName} ${appointment.assignedStaff.user.lastName}`);
    console.log(`Phone: ${appointment.assignedStaff.user.phone}`);
    console.log(`Scheduled: ${appointment.scheduledDate} at ${appointment.scheduledTime}`);
    console.log(`\nWe look forward to serving you!`);
    console.log('---\n');
  }

  async notifyCustomerRejection(appointment: any) {
    console.log('\n📧 EMAIL NOTIFICATION:');
    console.log('To:', appointment.customer.email);
    console.log('Subject: Booking Request Update');
    console.log('---');
    console.log(`Hi ${appointment.customer.firstName},`);
    console.log(`\nWe're sorry, but your booking request could not be approved.`);
    console.log(`Appointment #: ${appointment.appointmentNumber}`);
    console.log(`Reason: ${appointment.declineReason}`);
    console.log(`\nPlease contact us if you have any questions or would like to reschedule.`);
    console.log('---\n');
  }

  async notifySuperUsersDeclined(appointment: any) {
    console.log('\n🔔 SUPER USER NOTIFICATION:');
    console.log('Subject: Appointment Declined by Subcontractor');
    console.log('---');
    console.log(`Appointment ${appointment.appointmentNumber} was declined by ${appointment.assignedStaff.user.firstName} ${appointment.assignedStaff.user.lastName}`);
    console.log(`Reason: ${appointment.declineReason}`);
    console.log(`\nCustomer: ${appointment.customer.firstName} ${appointment.customer.lastName}`);
    console.log(`Phone: ${appointment.customer.phone}`);
    console.log(`Email: ${appointment.customer.email}`);
    console.log(`\nAction Required: Please contact customer to reschedule.`);
    console.log('---\n');
  }
}
