# Booking System Requirements

## Document Information
- **Date:** 2025-11-15
- **Version:** 1.0
- **Status:** Planning Phase

---

## Table of Contents
1. [Overview](#overview)
2. [Access Strategy](#access-strategy)
3. [User Personas & Features](#user-personas--features)
4. [Workflows](#workflows)
5. [Gap Analysis](#gap-analysis)
6. [Implementation Scope](#implementation-scope)

---

## Overview

This booking system allows external customers to book appointments for services, with an internal approval and assignment workflow managed by Super Users and Subcontractors.

### Key Principles
- Simple, frictionless booking for customers
- No customer self-service portal (all changes handled by internal staff)
- Location-based subcontractor assignment (1 subcontractor per location)
- Two-tier approval: Super User approval → Subcontractor acceptance

---

## Access Strategy

### Entry Points
Users can access the booking system via:
1. **Direct URL:** `https://yourapp.com/public/webapp/`
2. **QR Code:** Scannable barcode containing the booking URL

### QR Code Usage
- Printed on marketing materials (business cards, flyers, posters)
- Displayed on service vehicles
- Shared in email signatures
- Available at reception desks
- **Purpose:** Easy access to booking page - no authentication, no special features

---

## User Personas & Features

### 1. External Users (Customers)

**Role:** End customers who need to book services

**Access:**
- Public booking page (via URL or QR code scan)
- No authentication required

**Features:**
- Choose service from available options
- Select preferred date and time
- Fill in contact details (name, email, phone)
- Provide service address
- Add optional notes
- Submit booking request

**Notifications:**
- Receive booking confirmation via email/SMS (no action required)
- Receive appointment updates when rescheduled by Super User

**Restrictions:**
- Cannot view or manage appointments after booking
- Cannot cancel or reschedule
- All post-booking changes handled by internal staff

---

### 2. Subcontractors (Field Workers)

**Role:** Field staff who perform the actual service appointments

**Relationship:** Same as "Staff" entity in current system

**Assignment Rule:** 1 subcontractor per location (assumption)

**Access:**
- Staff portal with authentication
- Location-specific view (only see their location's appointments)

**Features:**
- View assigned appointment notifications
- Review appointment details (customer, service, date/time, address)
- **Accept** appointments (confirms they can attend)
- **Decline** appointments with reason:
  - Already fully booked
  - Outside skill area
  - Location too far
  - Other (free text)
- View their accepted appointments

**Notifications:**
- Receive notification when appointment is assigned to them
- Require response (Accept/Decline)

**Workflow:**
- When subcontractor accepts → Appointment status changes to "confirmed"
- When subcontractor declines → Super User is notified to handle manually

---

### 3. Super Users / Approved (Internal Staff)

**Role:** Internal staff who approve booking requests and manage workflow

**Access:**
- Admin portal with elevated permissions
- Full view of all locations

**Features:**
- Receive all incoming booking requests
- Review booking details before assignment
- **Approve** bookings:
  - System automatically assigns to subcontractor at selected location
  - Subcontractor receives notification
- **Reject** bookings:
  - Provide reason
  - Customer notified of rejection
- Handle declined appointments:
  - Notified when subcontractor declines
  - Contact customer directly (phone/email) to discuss rescheduling
  - Manually create new appointment in system
  - System sends new confirmation to customer
- View all appointments across all locations
- Monitor appointment statuses

**Workflow Responsibilities:**
1. First approval gate - decides if booking is valid/feasible
2. Assigns to location's subcontractor upon approval
3. Handles exceptions when subcontractor declines
4. Coordinates with customer for rescheduling

---

### 4. Administrators

**Role:** System administrators who configure and control the platform

**Access:**
- Admin portal with full permissions
- All administrative functions

**Features:**

#### Master Data Configuration
- Manage Services (name, description, duration, price, availability)
- Manage Locations (addresses, contact info, status)
- Manage Staff (subcontractors, super users, contact details)
- Manage Staff Schedules (working hours, availability)
- Link staff to locations (assignment rules)

#### User & Role Management
- Assign roles to staff members:
  - Subcontractor (field worker)
  - Super User (approver)
  - Administrator
- Set permissions per role
- Manage user access

#### System Settings
- Configure business hours
- Set booking rules:
  - Minimum advance notice (e.g., 24 hours)
  - Maximum booking window (e.g., 90 days)
  - Buffer times between appointments
- Customize notification templates (email/SMS)
- Configure notification triggers
- Set up system preferences

#### Operational Control
- Override appointment statuses
- View full audit logs
- Generate reports
- Monitor system health

---

## Workflows

### 1. New Booking Workflow

```
Customer visits booking page (via URL or QR scan)
    ↓
Selects service, date, time
    ↓
Fills in contact details and address
    ↓
Submits booking request
    ↓
System creates appointment with status: "pending"
    ↓
Customer receives confirmation: "Your request has been submitted"
    ↓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    ↓
Super User receives notification of new booking request
    ↓
Super User reviews booking details
    ↓
    ┌─────────┴─────────┐
    ↓                   ↓
APPROVE              REJECT
    ↓                   ↓
Status: "approved"    Notify customer
    ↓                 (booking rejected)
System assigns to
subcontractor at
that location
    ↓
Subcontractor receives notification
    ↓
    ┌─────────┴─────────┐
    ↓                   ↓
ACCEPT              DECLINE
    ↓                   ↓
Status: "confirmed"   Super User notified
    ↓                   ↓
Customer receives    Super User contacts
final confirmation   customer to reschedule
(email/SMS)             ↓
    ↓                 Manually creates
Service happens      new appointment
                        ↓
                    Customer receives
                    new confirmation
```

### 2. Appointment Status Flow

| Status | Description | Who Can Set | Next Actions |
|--------|-------------|-------------|--------------|
| **pending** | Waiting for Super User approval | System (on booking) | Super User approves/rejects |
| **approved** | Approved, waiting for Subcontractor | Super User | Subcontractor accepts/declines |
| **confirmed** | Subcontractor accepted | Subcontractor | Appointment happens |
| **rejected** | Super User rejected booking | Super User | Customer notified, workflow ends |
| **declined** | Subcontractor declined | Subcontractor | Super User reschedules |
| **completed** | Service performed | Subcontractor/Admin | Workflow ends |
| **cancelled** | Cancelled by internal staff | Super User/Admin | Customer notified |

### 3. Decline Handling Workflow

```
Subcontractor declines appointment
    ↓
System captures decline reason
    ↓
Super User receives alert:
"Appointment APT-20251115-0001 declined by John Smith"
"Reason: Already fully booked"
    ↓
Super User contacts customer (phone/email)
    ↓
Discusses alternative dates/times
    ↓
Super User manually creates new appointment in admin portal
    ↓
System sends confirmation to customer
    ↓
New appointment follows approval workflow
```

---

## Implementation

For detailed implementation plan, timelines, and task breakdown, please refer to:
- **[ACTION-PLAN.md](./ACTION-PLAN.md)** - Complete implementation roadmap with phases, tasks, and acceptance criteria
- **[CAP-BEST-PRACTICES.md](./CAP-BEST-PRACTICES.md)** - Development guidelines and coding standards

### Implementation Summary

---

## Success Criteria

### For Customers
- ✅ Can book appointment in < 3 minutes
- ✅ Receive confirmation within 5 minutes
- ✅ Clear communication on appointment status

### For Subcontractors
- ✅ Only see relevant appointments (their location)
- ✅ Can accept/decline in < 30 seconds
- ✅ Clear visibility of their schedule

### For Super Users
- ✅ Review and approve bookings in < 2 minutes each
- ✅ Full visibility across all locations
- ✅ Immediate alerts for declined appointments

### For Administrators
- ✅ Easy configuration without code changes
- ✅ Complete control over users and permissions
- ✅ Audit trail for all actions

---

## Technical Constraints

- Built on xxx
- Uses xxx for authentication in production
- Email via xxx
- SMS via xxx
- Database: via xxx
- UI: via xxx

---

## Security Considerations

1. **Role-Based Access Control (RBAC)**
   - Strict separation of duties
   - Subcontractors can only see their location
   - Super Users cannot modify system settings
   - Only Admins can assign roles

2. **Data Protection**
   - Customer PII encrypted at rest
   - Audit logging for all data access
   - GDPR compliance for data retention

3. **Authentication**
   - OAuth2 for internal users
   - No authentication for public booking (by design)
   - Session timeout after 30 minutes of inactivity

4. **Input Validation**
   - Sanitize all user inputs
   - Validate appointment dates/times
   - Prevent duplicate bookings

---

## Future Enhancements (Out of Scope)

- Customer self-service portal (if requirements change)
- Payment integration
- Advanced scheduling algorithms
- Multi-language support
- Integration with external calendar systems (Google, Outlook)
- Mobile apps for iOS/Android
- Real-time chat support
- Customer rating/review system
- Loyalty/rewards program

---

## Appendix

### Glossary

| Term | Definition |
|------|------------|
| **Appointment** | A scheduled service booking with date, time, and assigned staff |
| **Subcontractor** | Field worker who performs the service (same as Staff) |
| **Super User** | Internal staff who approves bookings and manages workflow |
| **Location** | Service delivery area, each has 1 assigned subcontractor |
| **Service** | Type of work offered (e.g., "Site Inspection", "Maintenance") |
| **QR Code** | Scannable barcode that links to booking page |

### References

- Current codebase: `/home/user/booking_prototype`
- Data model: `db/data-model.cds`
- Service definitions: `srv/booking-service.cds`
- Business logic: `srv/booking-service.js`

---

**End of Requirements Document**
