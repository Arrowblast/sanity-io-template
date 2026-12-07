import { PortableText } from "next-sanity";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { client } from "@/sanity/client";
import { PROJECT_QUERY } from "@/sanity/queries";

const options = { next: { revalidate: 30 } };

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectPageFallback />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

function ProjectPageFallback() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-8 py-16">
      <p className="text-zinc-600 dark:text-zinc-400">Loading project…</p>
    </main>
  );
}

async function ProjectContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await client.fetch(PROJECT_QUERY, { slug }, options);

  if (!project) return notFound();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-8 py-16">
      <Link
        href="/"
        className="text-sm text-zinc-600 hover:text-foreground dark:text-zinc-400"
      >
        ← All projects
      </Link>
      <article className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">{project.title}</h1>
        {project.role ? (
          <p className="text-zinc-600 dark:text-zinc-400">{project.role}</p>
        ) : null}
        {project.summary ? <p className="text-lg">{project.summary}</p> : null}
        {project.url ? (
          <a
            href={project.url}
            className="font-medium underline underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            View project
          </a>
        ) : null}
        {Array.isArray(project.body) && project.body.length > 0 ? (
          <div className="prose dark:prose-invert">
            <PortableText value={project.body} />
          </div>
        ) : null}
      </article>
    </main>
  );
}
