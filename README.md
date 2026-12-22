# CineBook

## Project Overview

CineBook is a full-stack movie ticket booking app. Browse popular and upcoming movies, search and filter the catalog, view movie details, choose a screening and seats, and review bookings.

Movie data is served by the backend from TMDB. Showtimes are currently sample data, and bookings and booked seats are saved in browser `localStorage`, so they are not synchronized across devices.

## Features

- Browse popular and upcoming movies.
- Search movies and filter by genre.
- View detailed movie information.
- Browse available showtimes and movie formats.
- Select seats using an interactive seat layout.
- Confirm bookings and view booking confirmations.
- View saved bookings in My Bookings.
- Prevent selecting already-booked seats.
- Responsive design for desktop and mobile.
- Light and dark theme with persistent preferences.
- Registration and login forms with Zod validation.
- Toast notifications for user feedback.

## Navigation

The responsive navbar links to Home, Movies, and My Bookings. On smaller screens, these links are available from the menu button. The account icon opens shortcuts to My Bookings, Sign In, and Create Account. Use the theme button to switch between light and dark themes; the selected theme is saved in browser `localStorage`.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, React Router, TanStack Query, Axios, Tailwind CSS v4, daisyUI, Lucide React, React Hook Form, Zod, and React Hot Toast.
- **Backend:** Node.js, Express, TypeScript
- **Shared types:** TypeScript declarations in the `@project/shared` workspace
- **Movie data:** The Movie Database (TMDB) API

## Prerequisites

- Node.js and npm
- A TMDB API read access token

## Environment Variables

Create `backend/.env` with your TMDB token:

```env
TMDB_ACCESS_TOKEN=your_tmdb_access_token
```

Create `frontend/.env` with the backend API base URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Do not commit `.env` files or API tokens.

## Installation

Install dependencies once from the repository root. npm installs the frontend, backend, and shared workspaces and manages a single root lockfile:

```bash
npm install
```

## Backend Setup

With `backend/.env` configured, start the API server from the repository root:

```bash
npm run dev:backend
```

The backend listens at `http://localhost:5000`. Movie endpoints are prefixed with `/api/movies`:

| Method | Path                              | Description                                        |
| ------ | --------------------------------- | -------------------------------------------------- |
| `GET`  | `/api/movies`                     | Discover movies; supports `page` and `with_genres` |
| `GET`  | `/api/movies/popular`             | Get popular movies                                 |
| `GET`  | `/api/movies/upcoming`            | Get upcoming movies                                |
| `GET`  | `/api/movies/search?query=<term>` | Search movies; supports `page` and `with_genres`   |
| `GET`  | `/api/movies/:movieId`            | Get movie details                                  |

## Frontend Setup

With `frontend/.env` configured and the backend running, start the web app in another terminal:

```bash
npm run dev:frontend
```

Vite prints the local URL when the development server is ready.

## Workspace Commands

| Command                | Description                           |
| ---------------------- | ------------------------------------- |
| `npm run dev:frontend` | Start the frontend development server |
| `npm run dev:backend`  | Start the backend in watch mode       |
| `npm run build`        | Build the backend and frontend        |
| `npm run typecheck`    | Type-check both workspaces            |
| `npm run lint`         | Run frontend ESLint                   |

## Project Structure

```text
frontend/       React application
backend/        Express API
shared/types/   Shared movie, showtime, and booking interfaces
```
