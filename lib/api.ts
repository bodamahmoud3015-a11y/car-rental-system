import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const register = (data: { name: string; email: string; password: string }) =>
  api.post<string>("/api/auth/register", data);

export const login = (data: { email: string; password: string }) =>
  api.post<string>("/api/auth/login", data);

// Cars
export const getCars = () => api.get<Car[]>("/api/cars");
export const getCarById = (id: number) => api.get<Car>(`/api/cars/${id}`);
export const createCar = (data: Partial<Car>) => api.post<Car>("/api/cars", data);

// Bookings
export const createBooking = (carId: number, startDate: string, endDate: string) =>
  api.post<Booking>(`/api/booking?carId=${carId}&startDate=${startDate}&endDate=${endDate}`);

export const getMyBookings = () => api.get<Booking[]>("/api/booking/my");

export const cancelBooking = (bookingId: number) =>
  api.delete<Booking>(`/api/booking/${bookingId}`);

// Payment
export const payBooking = (bookingId: number) =>
  api.post<Booking>(`/api/payment/${bookingId}`);

// Types
export interface Car {
  id: number;
  name: string;
  brand: string;
  pricePerDay: number;
  available: boolean;
  description: string;
  mainImage: string;
}

export interface Booking {
  id: number;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: "PENDING" | "PAID" | "CANCELLED";
  car: Car;
  user: { id: number; name: string; email: string };
}
