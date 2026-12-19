import { Link, useLocation, useNavigate } from "react-router";
import { addBooking } from "../service/bookingService";
import type { Booking, Showtime } from "@project/shared";
import { useState } from "react";
import type { TMDBMovieDetails } from "@project/shared";
import MoviePoster from "../components/MoviePoster";
import { updateBookedSeats } from "../service/showtimeService";
import toast from "react-hot-toast";

type BookingSummaryState = {
  movie?: TMDBMovieDetails;
  showtime?: Showtime;
  selectedSeats?: string[];
  totalPrice?: number;
};

export default function BookingSummary() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as BookingSummaryState | null) ?? null;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const hasValidBooking =
    Boolean(state?.movie) &&
    Boolean(state?.showtime) &&
    Array.isArray(state?.selectedSeats) &&
    state.selectedSeats.length > 0;

  if (
    !hasValidBooking ||
    !state?.movie ||
    !state?.showtime ||
    !state?.selectedSeats
  ) {
    return (
      <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-4 py-8 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">
          No booking details found
        </h1>
        <p className="mt-1.5 text-sm text-base-content/70">
          It looks like this page was refreshed or opened directly without
          selected seats. Please choose a movie and showtime first.
        </p>
        <Link to="/movies" className="btn btn-primary btn-sm mt-4">
          Browse Movies
        </Link>
      </section>
    );
  }

  const { movie, showtime, selectedSeats } = state;
  const calculatedTotal = selectedSeats.length * showtime.price;

  const handleConfirmBooking = async () => {
    if (isSubmitting) return;

    const newBooking: Booking = {
      id: crypto.randomUUID(),
      movie,
      showtime,
      seats: selectedSeats,
      totalPrice: calculatedTotal,
      bookingDate: new Date().toISOString(),
    };

    try {
      setErrorMessage("");
      setIsSubmitting(true);
      updateBookedSeats(Number(movie.id), showtime.id, selectedSeats);
      addBooking(newBooking);
      toast.success("Booking confirmed successfully!");
      navigate(`/booking-confirmation/${newBooking.id}`);
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-md sm:p-7">
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
          Booking Summary
        </h1>

        {/* Movie & Showtime Info */}
        <div className="mt-5 flex items-start gap-4 border-b border-base-300 pb-6 sm:gap-5">
          <MoviePoster
            posterPath={movie.poster_path}
            title={movie.title}
            className="aspect-[2/3] w-24 shrink-0 rounded-xl object-cover shadow-sm sm:w-28"
          />

          <div className="min-w-0 space-y-1">
            <h2 className="text-lg font-bold leading-snug sm:text-xl">
              {movie.title}
            </h2>
            <p className="text-xs text-base-content/70 sm:text-sm">
              Date: {showtime.date}
            </p>
            <p className="text-xs text-base-content/70 sm:text-sm">
              Time: {showtime.time}
            </p>
            <p className="text-xs text-base-content/70 sm:text-sm">
              {showtime.hall} · {showtime.format}
            </p>
          </div>
        </div>

        {/* Selected Seats */}
        <div className="border-b border-base-300 py-5">
          <p className="text-sm font-semibold text-base-content">
            Selected Seats
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedSeats.map((seat) => (
              <span
                key={seat}
                className="badge badge-success badge-outline rounded-full px-3 py-2.5 text-xs font-semibold"
              >
                {seat}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between py-5">
          <span className="text-base font-semibold text-base-content">
            Total Price
          </span>
          <span className="text-lg font-bold text-success sm:text-xl">
            ${calculatedTotal.toFixed(2)}
          </span>
        </div>

        <div className="space-y-2.5">
          {errorMessage && (
            <div role="alert" className="alert alert-error rounded-xl text-sm">
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="button"
            className="btn btn-primary h-11 w-full rounded-xl text-sm font-semibold"
            disabled={isSubmitting}
            onClick={handleConfirmBooking}
          >
            {isSubmitting ? (
              <>
                <span className="loading loading-spinner loading-sm" />
                Confirming...
              </>
            ) : (
              "Confirm Booking"
            )}
          </button>

          <Link
            to={`/movies/${movie.id}/seats/${showtime.id}`}
            state={{ selectedSeats }}
            className="btn h-11 w-full rounded-xl border-base-300 bg-base-200/70 text-sm font-semibold text-base-content hover:bg-base-200"
          >
            Cancel
          </Link>
        </div>
      </div>
    </section>
  );
}
