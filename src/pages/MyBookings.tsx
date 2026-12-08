import { useState } from "react";
import { Link } from "react-router";
import { getBookings, removeBooking } from "../service/bookingService";
import BookingCard from "../components/BookingCard";
import type { Booking } from "../types/Booking";

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>(() => getBookings());

  const handleCancelBooking = (id: string) => {
    const existedBookings = removeBooking(id);
    setBookings(existedBookings);
  };

  if (bookings.length === 0) {
    return (
      <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-4 py-10 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">My Bookings</h1>
        <p className="mt-2 text-sm text-base-content/70">
          You don&apos;t have any bookings yet. Pick a movie and showtime to
          reserve your seats.
        </p>
        <Link to="/movies" className="btn btn-primary btn-sm mt-5">
          Browse Movies
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            My Bookings
          </h1>
          <p className="text-xs text-base-content/60 sm:text-sm">
            {bookings.length} {bookings.length === 1 ? "booking" : "bookings"}
          </p>
        </div>
        <Link to="/movies" className="btn btn-outline btn-primary btn-sm">
          Book More Tickets
        </Link>
      </div>

      <div className="space-y-4">
        {bookings.map((booking) => (
          <BookingCard
            key={booking.id}
            booking={booking}
            onCancel={handleCancelBooking}
          />
        ))}
      </div>
    </section>
  );
}
