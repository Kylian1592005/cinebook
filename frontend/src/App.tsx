import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MyBookings from "./pages/MyBookings";
import MovieDetails from "./pages/MovieDetails";
import SeatSelection from "./pages/SeatSelection";
import BookingSummay from "./pages/BookingSummay";
import BookingConfirmation from "./pages/BookingConfirmation";
import Register from "./pages/Register";
import Login from "./pages/Login";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "movies", Component: Movies },
      { path: "movies/:movieId", Component: MovieDetails },
      { path: "movies/:movieId/seats/:showtimeId", Component: SeatSelection },
      { path: "booking-summary", Component: BookingSummay },
      {
        path: "booking-confirmation/:bookingId",
        Component: BookingConfirmation,
      },
      { path: "my-bookings", Component: MyBookings },
      { path: "sign-up", Component: Register },
      { path: "sign-in", Component: Login },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
