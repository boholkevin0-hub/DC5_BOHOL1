import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return { title: project?.name ?? "Project not found" };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "broken") {
    throw new Error("The project could not be loaded.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  await new Promise<void>((resolve) => setTimeout(resolve, 500));

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10">
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
          Featured project
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          {project.name}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          {project.description}
        </p>

        <FavoriteButton />

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/projects"
            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            ← Back to projects
          </Link>
        </div>
      </article>
    </main>
  );
}
