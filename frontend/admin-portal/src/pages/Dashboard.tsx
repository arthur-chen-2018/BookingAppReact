import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { appointmentApi, Appointment } from '../lib/api';
import { format } from 'date-fns';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [declineReason, setDeclineReason] = useState('');

  const isSuperUser = user?.role === 'SUPER_USER' || user?.role === 'ADMIN';
  const isSubcontractor = user?.role === 'SUBCONTRACTOR';

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = isSuperUser
        ? await appointmentApi.getAll(filter || undefined)
        : await appointmentApi.getMyAppointments(filter || undefined);
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [filter]);

  const handleApprove = async (id: string) => {
    setActionLoading(true);
    try {
      await appointmentApi.approve(id);
      await fetchAppointments();
      setSelectedAppointment(null);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to approve');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async (id: string) => {
    if (!declineReason.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }
    setActionLoading(true);
    try {
      await appointmentApi.reject(id, declineReason);
      await fetchAppointments();
      setSelectedAppointment(null);
      setDeclineReason('');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to reject');
    } finally {
      setActionLoading(false);
    }
  };

  const handleAccept = async (id: string) => {
    setActionLoading(true);
    try {
      await appointmentApi.accept(id);
      await fetchAppointments();
      setSelectedAppointment(null);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to accept');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDecline = async (id: string) => {
    if (!declineReason.trim()) {
      alert('Please provide a reason for declining');
      return;
    }
    setActionLoading(true);
    try {
      await appointmentApi.decline(id, declineReason);
      await fetchAppointments();
      setSelectedAppointment(null);
      setDeclineReason('');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to decline');
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      APPROVED: 'bg-blue-100 text-blue-800',
      CONFIRMED: 'bg-green-100 text-green-800',
      DECLINED: 'bg-red-100 text-red-800',
      REJECTED: 'bg-red-100 text-red-800',
      COMPLETED: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {isSuperUser ? 'Super User Dashboard' : 'My Appointments'}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Welcome back, {user?.firstName} {user?.lastName}
              </p>
            </div>
            <button
              onClick={logout}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Status
          </label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">All Appointments</option>
            {isSuperUser && <option value="PENDING">Pending Review</option>}
            {isSubcontractor && <option value="APPROVED">Awaiting My Response</option>}
            <option value="CONFIRMED">Confirmed</option>
            <option value="DECLINED">Declined</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>

        {/* Appointments List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading appointments...</p>
          </div>
        ) : appointments.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500">No appointments found</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {appointments.map((appointment) => (
              <div
                key={appointment.id}
                className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {appointment.appointmentNumber}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {appointment.service.name} ({appointment.service.duration} min)
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      appointment.status
                    )}`}
                  >
                    {appointment.status}
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-600">Customer</p>
                    <p className="font-medium">
                      {appointment.customer.firstName} {appointment.customer.lastName}
                    </p>
                    <p className="text-sm text-gray-600">{appointment.customer.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Scheduled</p>
                    <p className="font-medium">
                      {format(new Date(appointment.scheduledDate), 'MMM dd, yyyy')} at{' '}
                      {appointment.scheduledTime}
                    </p>
                    <p className="text-sm text-gray-600">
                      {appointment.customerAddress}, {appointment.customerCity},{' '}
                      {appointment.customerState}
                    </p>
                  </div>
                </div>

                {appointment.customerNotes && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 font-medium">Notes:</p>
                    <p className="text-sm text-gray-800">{appointment.customerNotes}</p>
                  </div>
                )}

                {appointment.declineReason && (
                  <div className="mb-4 p-3 bg-red-50 rounded-lg border border-red-200">
                    <p className="text-sm text-red-600 font-medium">Decline Reason:</p>
                    <p className="text-sm text-red-800">{appointment.declineReason}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 mt-4 pt-4 border-t">
                  {isSuperUser && appointment.status === 'PENDING' && (
                    <>
                      <button
                        onClick={() => handleApprove(appointment.id)}
                        disabled={actionLoading}
                        className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => setSelectedAppointment(appointment)}
                        disabled={actionLoading}
                        className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {isSubcontractor && appointment.status === 'APPROVED' && (
                    <>
                      <button
                        onClick={() => handleAccept(appointment.id)}
                        disabled={actionLoading}
                        className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => setSelectedAppointment(appointment)}
                        disabled={actionLoading}
                        className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
                      >
                        Decline
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Decline/Reject Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">
              {isSuperUser ? 'Reject' : 'Decline'} Appointment
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Please provide a reason for {isSuperUser ? 'rejecting' : 'declining'} this
              appointment:
            </p>
            <textarea
              value={declineReason}
              onChange={(e) => setDeclineReason(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              placeholder="Enter reason..."
            />
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => {
                  isSuperUser
                    ? handleReject(selectedAppointment.id)
                    : handleDecline(selectedAppointment.id);
                }}
                disabled={actionLoading}
                className="flex-1 px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
              >
                {actionLoading ? 'Processing...' : 'Confirm'}
              </button>
              <button
                onClick={() => {
                  setSelectedAppointment(null);
                  setDeclineReason('');
                }}
                disabled={actionLoading}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 font-medium rounded-lg hover:bg-gray-300 disabled:opacity-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
