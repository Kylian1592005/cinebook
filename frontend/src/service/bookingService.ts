import type { Booking } from "@project/shared";

const STORAGE_KEY = "cinebook-bookings";

export function getBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Booking[]) : [];
  } catch (error) {
    console.error("Failed to retrieve bookings from localStorage:", error);
    return [];
  }
}

export function addBooking(booking: Booking): Booking[] {
  const existingBookings = getBookings();
  const updatedBookings = [...existingBookings, booking];

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));
    return updatedBookings;
  } catch (error) {
    console.error("Failed to save booking to localStorage:", error);
    throw error;
  }
}

export function removeBooking(id: string): Booking[] {
  const existingBookings = getBookings();
  const updatedBookings = existingBookings.filter(
    (booking) => booking.id !== id,
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));
  return updatedBookings;
}

