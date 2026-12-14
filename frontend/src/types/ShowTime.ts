export type Showtime = {
  movieId: number;
  id: string;
  date: string;
  time: string;
  hall: string;
  format: "2D" | "3D" | "IMAX";
  price: number;
  bookedSeats: string[];
}