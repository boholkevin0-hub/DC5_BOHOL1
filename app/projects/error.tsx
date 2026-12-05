"use client";

export default function ProjectsError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main>
      <h1>Something went wrong with this project</h1>
      <p>{error.message}</p>
      <button onClick={() => retry()}>Try again</button>
    </main>
  );
}
