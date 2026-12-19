import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getMovieDetails } from "../service/movieService";
import { getShowtimes } from "../service/showtimeService";

const ROWS = ["A", "B", "C", "D", "E"];
const COLS = [1, 2, 3, 4, 5, 6];

export default function SeatSelection() {
  const { movieId, showtimeId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const previousState = location.state as {
    selectedSeats?: string[];
  } | null;

  const [selectedSeats, setSelectedSeats] = useState<string[]>(
    previousState?.selectedSeats ?? [],
  );

  const numericMovieId = Number(movieId);
  const isValidMovieId = Number.isInteger(numericMovieId) && numericMovieId > 0;

  const {
    data: movie,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["movieDetails", movieId],
    queryFn: () => getMovieDetails(numericMovieId),
    enabled: isValidMovieId,
  });

  const toggleSeat = (seatId: string) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((seat) => seat !== seatId)
        : [...prev, seatId],
    );
  };

  const showtime = getShowtimes(numericMovieId).find(
    (item) => item.id === showtimeId,
  );

  if (!movie || !showtime) {
    return (
      <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-4 py-8 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">
          Showtime not found
        </h1>
        <p className="mt-1.5 text-sm text-base-content/70">
          The selected movie or screening time doesn&apos;t exist.
        </p>
        <Link to="/movies" className="btn btn-primary btn-sm mt-4">
          Back to Movies
        </Link>
      </section>
    );
  }

  const totalPrice = selectedSeats.length * showtime.price;

  const handleConfirmBooking = () => {
    navigate("/booking-summary", {
      state: {
        movie,
        showtime,
        selectedSeats,
        totalPrice,
      },
    });
  };

  if (!isValidMovieId) {
    return (
      <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-4 py-8 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">
          Invalid movie ID
        </h1>
        <p className="mt-1.5 text-sm text-base-content/70">
          The movie link is invalid. Please choose a valid movie and showtime.
        </p>
        <Link to="/movies" className="btn btn-primary btn-sm mt-4">
          Back to Movies
        </Link>
      </section>
    );
  }

  if (isLoading) {
    return (
      <section className="mx-auto max-w-4xl space-y-5 px-4 py-5 sm:px-6">
        <div className="skeleton h-6 w-32" />
        <div className="skeleton h-20 w-full rounded-box" />
        <div className="skeleton h-72 w-full rounded-box" />
        <div className="skeleton h-16 w-full rounded-box" />
      </section>
    );
  }

  if (isError) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div role="alert" className="alert alert-error shadow-sm">
          <div className="flex-1">
            <h3 className="font-semibold">Failed to load movie details</h3>
            <p className="text-xs opacity-90">
              {error instanceof Error
                ? error.message
                : "An unexpected error occurred."}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => refetch()}
              className="btn btn-sm"
            >
              Retry
            </button>
            <Link to="/movies" className="btn btn-ghost btn-sm">
              Back to Movies
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl space-y-5 px-4 py-5 sm:px-6">
      <Link
        to={`/movies/${movie.id}`}
        className="btn btn-ghost btn-xs -ml-2 gap-1 text-base-content/70 hover:text-primary"
      >
        ← Back to {movie.title}
      </Link>

      {/* Showtime Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-box border border-base-300 bg-base-100 p-4 shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            {movie.title}
          </h1>
          <p className="mt-0.5 text-xs text-base-content/70 sm:text-sm">
            {showtime.date} • {showtime.time} • {showtime.hall} (
            {showtime.format})
          </p>
        </div>
        <span className="badge badge-primary badge-outline font-semibold">
          ${showtime.price} / seat
        </span>
      </div>

      {/* Screen & Seat Grid */}
      <div className="rounded-box border border-base-300 bg-base-100 p-5 shadow-sm">
        <div className="mx-auto mb-6 max-w-md text-center">
          <div className="h-2 rounded-full bg-primary/40 shadow-sm" />
          <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-widest text-base-content/50">
            Screen
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          {ROWS.map((row) => (
            <div key={row} className="flex items-center gap-2">
              <span className="w-4 text-center text-xs font-semibold text-base-content/60">
                {row}
              </span>
              <div className="flex gap-1.5 sm:gap-2">
                {COLS.map((col) => {
                  const seatId = `${row}${col}`;
                  const isBooked = Array.isArray(showtime.bookedSeats)
                    ? showtime.bookedSeats.includes(seatId)
                    : false;
                  const isSelected = selectedSeats.includes(seatId);

                  return (
                    <button
                      key={seatId}
                      type="button"
                      disabled={isBooked}
                      onClick={() => toggleSeat(seatId)}
                      className={`btn btn-xs h-8 w-8 rounded-md p-0 text-xs font-medium sm:h-9 sm:w-9 ${
                        isBooked
                          ? "btn-disabled bg-base-300 text-base-content/30"
                          : isSelected
                            ? "btn-primary"
                            : "btn-outline border-base-300 hover:border-primary"
                      }`}
                    >
                      {seatId}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap justify-center gap-4 border-t border-base-200 pt-4 text-xs text-base-content/70">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-3.5 w-3.5 rounded border border-base-300 bg-base-100" />
            Available
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-3.5 w-3.5 rounded bg-primary" />
            Selected
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-3.5 w-3.5 rounded bg-base-300" />
            Booked
          </div>
        </div>
      </div>

      {/* Booking Summary Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-box border border-base-300 bg-base-100 p-4 shadow-sm">
        <div className="text-sm">
          <p className="text-base-content/70">
            Selected Seats:{" "}
            <span className="font-semibold text-base-content">
              {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}
            </span>
          </p>
          <p className="mt-0.5 text-base font-bold">
            Total: ${totalPrice.toFixed(2)}
          </p>
        </div>

        <button
          type="button"
          onClick={handleConfirmBooking}
          disabled={selectedSeats.length === 0}
          className="btn btn-primary btn-sm"
        >
          Confirm Booking ({selectedSeats.length})
        </button>
      </div>
    </section>
  );
}
