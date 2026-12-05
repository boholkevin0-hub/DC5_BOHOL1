import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Project not found</h1>
      <p>The project you are looking for does not exist.</p>
      <Link href="/">Back home</Link>
    </main>
  );
}
