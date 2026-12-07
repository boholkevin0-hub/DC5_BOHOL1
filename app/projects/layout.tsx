import type { ReactNode } from "react";

export default function ProjectsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <section className="min-h-[calc(100vh-56px)] bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 pt-8">
        <h2 className="text-sm font-bold uppercase tracking-[0.25em] text-slate-500">
          My project showcase
        </h2>
      </div>
      {children}
    </section>
  );
}
