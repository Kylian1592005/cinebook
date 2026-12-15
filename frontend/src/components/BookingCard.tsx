import { Link } from "react-router";
import type { Booking } from "../types/Booking";
import MoviePoster from "./MoviePoster";

type BookingCardProps = {
  booking: Booking;
};

export default function BookingCard({ booking }: BookingCardProps) {
  const movie = booking.movie;
  const showtime = booking.showtime;
  const seats = booking.seats;

  return (
    <div className="card md:card-side bg-base-100 shadow-xl border border-base-300 overflow-hidden max-w-2xl mx-auto">
      <figure className="md:w-48 shrink-0 bg-base-200">
        <MoviePoster
          posterPath={movie.poster_path}
          title={movie.title || "Movie Poster"}
          className="w-full h-64 md:h-full object-cover"
        />
      </figure>

      <div className="card-body p-5 justify-between">
        <div>
          <div className="flex flex-wrap justify-between items-start gap-2">
            <h2 className="card-title text-xl font-bold text-base-content">
              {movie.title}
            </h2>
            <div className="badge badge-outline font-mono text-xs">
              ID: {booking.id}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 text-sm bg-base-200/60 p-3 rounded-lg">
            <div>
              <p className="text-xs opacity-60 uppercase font-semibold">Date</p>
              <p className="font-medium">{showtime.date}</p>
            </div>
            <div>
              <p className="text-xs opacity-60 uppercase font-semibold">Time</p>
              <p className="font-medium">{showtime.time}</p>
            </div>
            <div>
              <p className="text-xs opacity-60 uppercase font-semibold">Hall</p>
              <p className="font-medium">{showtime.hall}</p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs opacity-60 uppercase font-semibold mb-1.5">
              Selected Seats ({seats.length || 0})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {seats.map((seat) => (
                <span
                  key={seat}
                  className="badge badge-primary badge-sm font-semibold"
                >
                  {seat}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="divider my-2"></div>

          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <p className="text-xs font-medium opacity-70">Total Paid</p>
              <p className="text-xl font-extrabold text-primary">
                ${booking.totalPrice.toFixed(2)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/booking-confirmation/${booking.id}`}
                className="btn btn-primary btn-sm rounded-lg"
              >
                View Ticket
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
