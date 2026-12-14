import { useState } from "react";
import { Link, useParams } from "react-router";
import { getBookings } from "../service/bookingService";
import confirmedIcon from "../assets/confirm.png";

const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default function BookingConfirmation() {
  const { bookingId } = useParams();
  const [imgError, setImgError] = useState(false);

  const booking = getBookings().find((item) => item.id === bookingId);

  if (!booking) {
    return (
      <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-4 py-10 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">
          No booking found
        </h1>
        <p className="mt-1.5 text-sm text-base-content/70">
          We couldn&apos;t find a confirmation for that booking ID.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link to="/my-bookings" className="btn btn-primary btn-sm">
            My Bookings
          </Link>
          <Link to="/" className="btn btn-ghost btn-sm">
            Back To Home
          </Link>
        </div>
      </section>
    );
  }

  const movie = booking.movie;
  const showtime = booking.showtime;
  const seats = booking.seats;

  const rawPoster = movie.poster_path?.trim();
  const posterUrl =
    !rawPoster || imgError
      ? null
      : rawPoster.startsWith("http")
        ? rawPoster
        : `${TMDB_IMAGE_BASE_URL}${rawPoster.startsWith("/") ? rawPoster : `/${rawPoster}`}`;

  return (
    <section className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
      <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-md">
        <div className="flex flex-col items-center border-b border-base-300 px-5 py-6 text-center sm:px-7">
          <img
            src={confirmedIcon}
            alt="Booking Confirmed"
            className="h-11 w-11 object-contain"
          />
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-base-content sm:text-3xl">
            Booking Confirmed!
          </h1>
          <p className="mt-1 text-sm text-base-content/70">
            Your tickets are ready.
          </p>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          <div className="flex items-start gap-4 sm:gap-5">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={movie.title}
                onError={() => setImgError(true)}
                className="aspect-[2/3] w-20 shrink-0 rounded-xl object-cover shadow-sm sm:w-24"
              />
            ) : (
              <div className="flex aspect-[2/3] w-20 shrink-0 items-center justify-center rounded-xl border border-base-300 bg-base-200 px-2 text-center text-xs text-base-content/50 shadow-sm sm:w-24">
                No Poster
              </div>
            )}

            <div className="min-w-0 flex-1 space-y-1.5">
              <span className="badge badge-outline font-mono text-xs">
                ID: {booking.id}
              </span>
              <h2 className="text-lg font-bold leading-snug sm:text-xl">
                {movie.title}
              </h2>
              <p className="text-xs text-base-content/60">
                {showtime.format} Screening
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-base-300">
            <table className="table table-zebra table-sm sm:table-md">
              <tbody>
                <tr>
                  <th className="w-36 text-base-content/70">Date</th>
                  <td className="font-medium">{showtime.date}</td>
                </tr>
                <tr>
                  <th className="text-base-content/70">Time</th>
                  <td className="font-medium">{showtime.time}</td>
                </tr>
                <tr>
                  <th className="text-base-content/70">Hall</th>
                  <td className="font-medium">{showtime.hall}</td>
                </tr>
                <tr>
                  <th className="text-base-content/70">Seats</th>
                  <td>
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
                  </td>
                </tr>
                <tr>
                  <th className="text-base-content/70">Total Paid</th>
                  <td className="text-base font-extrabold text-success">
                    ${Number(booking.totalPrice).toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-xl bg-base-200/60 p-4 text-center">
            <h3 className="text-sm font-bold">Enjoy your movie!</h3>
            <p className="mt-0.5 text-xs text-base-content/70">
              Please show your booking details at the cinema.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Link
              to="/my-bookings"
              className="btn btn-primary h-11 flex-1 rounded-xl text-sm font-semibold"
            >
              View My Bookings
            </Link>
            <Link
              to="/"
              className="btn h-11 flex-1 rounded-xl border-base-300 bg-base-200/70 text-sm font-semibold text-base-content hover:bg-base-200"
            >
              Back To Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
