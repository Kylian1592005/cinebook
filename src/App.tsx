import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MyBookings from "./pages/MyBookings";
import SignIn from "./pages/SignIn";
import MovieDetails from "./pages/MovieDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "movies", Component: Movies },
      { path: "movies/:movieId", Component: MovieDetails },
      { path: "my-bookings", Component: MyBookings },
      { path: "sign-in", Component: SignIn },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
