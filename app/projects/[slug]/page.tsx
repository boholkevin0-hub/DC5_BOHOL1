import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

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

  // Demo delay from class so the loading screen can be seen.
  await new Promise<void>((resolve) => setTimeout(resolve, 2000));

  return (
    <main>
      <h1>{project.name}</h1>
      <p>{project.description}</p>
      <Link href="/projects">Back to projects</Link>
    </main>
  );
}
