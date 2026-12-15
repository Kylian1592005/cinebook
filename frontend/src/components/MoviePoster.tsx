import { useState } from "react";

const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

type MoviePosterProps = {
  posterPath: string | null;
  title: string;
  className: string;
  loading?: "eager" | "lazy";
};

export default function MoviePoster({
  posterPath,
  title,
  className,
  loading,
}: MoviePosterProps) {
  const [failedPosterPath, setFailedPosterPath] = useState<string | null>(null);
  const rawPoster = posterPath?.trim();
  const posterUrl =
    !rawPoster || failedPosterPath === rawPoster
      ? null
      : rawPoster.startsWith("http")
        ? rawPoster
        : `${TMDB_IMAGE_BASE_URL}${rawPoster.startsWith("/") ? rawPoster : `/${rawPoster}`}`;

  if (!posterUrl) {
    return (
      <div
        className={`flex items-center justify-center border border-base-300 bg-base-200 px-4 text-center text-xs text-base-content/50 ${className}`}
      >
        No Poster
      </div>
    );
  }

  return (
    <img
      src={posterUrl}
      alt={title}
      loading={loading}
      onError={() => setFailedPosterPath(rawPoster ?? null)}
      className={className}
    />
  );
}
