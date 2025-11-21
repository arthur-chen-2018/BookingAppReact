import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  staff?: {
    id: string;
    location: {
      id: string;
      name: string;
    };
  };
}

export interface Appointment {
  id: string;
  appointmentNumber: string;
  status: string;
  scheduledDate: string;
  scheduledTime: string;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  service: {
    name: string;
    duration: number;
  };
  customerAddress: string;
  customerCity: string;
  customerState: string;
  customerNotes?: string;
  declineReason?: string;
}

export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ access_token: string; user: User }>('/auth/login', { email, password }),
  getProfile: () => api.get<User>('/auth/me'),
};

export const appointmentApi = {
  getAll: (status?: string) =>
    api.get<Appointment[]>('/appointments', { params: { status } }),
  getMyAppointments: (status?: string) =>
    api.get<Appointment[]>('/appointments/my-appointments', { params: { status } }),
  approve: (id: string) => api.patch(`/appointments/${id}/approve`),
  reject: (id: string, reason: string) =>
    api.patch(`/appointments/${id}/reject`, { reason }),
  accept: (id: string) => api.patch(`/appointments/${id}/accept`),
  decline: (id: string, reason: string) =>
    api.patch(`/appointments/${id}/decline`, { reason }),
};
