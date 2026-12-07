import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">About Me</h1>
      <p>My name is Kevin Bohol. I am a college student in MDC.</p>
      <p>I enjoy programming and creating websites.</p>
    </main>
  );
}