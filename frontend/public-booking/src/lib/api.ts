import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number;
  price: number;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
}

export interface CreateAppointmentDto {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  serviceId: string;
  locationId: string;
  scheduledDate: string;
  scheduledTime: string;
  customerAddress: string;
  customerCity: string;
  customerState: string;
  customerZipCode: string;
  customerNotes?: string;
}

export const bookingApi = {
  getServices: () => api.get<Service[]>('/services?isActive=true'),
  getLocations: () => api.get<Location[]>('/locations?isActive=true'),
  createAppointment: (data: CreateAppointmentDto) => api.post('/appointments', data),
};
