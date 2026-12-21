import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MyBookings from "./pages/MyBookings";
import MovieDetails from "./pages/MovieDetails";
import SeatSelection from "./pages/SeatSelection";
import BookingSummay from "./pages/BookingSummay";
import BookingConfirmation from "./pages/BookingConfirmation";
import Signup from "./pages/Signup";
import Signin from "./pages/SignIn";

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
      { path: "sign-in", Component: Signin },
      { path: "sign-up", Component: Signup },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
