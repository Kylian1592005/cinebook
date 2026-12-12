export async function getPopularMovies() {
  const url = "https://api.themoviedb.org/3/movie/popular";

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error: unknown) {
    console.error("Fetch failed:", error);
    throw error;
  }
}

export async function getUpcomingMovies() {
  const url = "https://api.themoviedb.org/3/movie/upcoming";

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error: unknown) {
    console.error("Fetch failed:", error);
    throw error;
  }
}

export async function searchMovies(query: string) {
  const params = new URLSearchParams({
    query,
    language: "en-US",
    page: "1",
  });

  const url = `https://api.themoviedb.org/3/search/movie?${params}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error(
      `TMDB API error: ${response.status} ${response.statusText}`,
    );
  }

  return await response.json();
}
