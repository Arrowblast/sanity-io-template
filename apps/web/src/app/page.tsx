import { client } from "@/sanity/client";
import { ARTISTS_QUERY, PROJECTS_QUERY } from "@/sanity/queries";
import Link from "next/link";

const options = { next: { revalidate: 30 } };

export default async function ProjectsPage() {
  const projects = await client.fetch(PROJECTS_QUERY, {}, options);
  const artists = await client.fetch(ARTISTS_QUERY, {}, options);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-8 py-16">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Work pulled from Sanity.
        </p>
      </div>
      {projects.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">No projects yet.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {projects.map((project) => (
            <li key={project._id}>
              <Link
                href={`/${project.slug?.current}`}
                className="block rounded-lg border border-black/[.08] p-4 transition-colors hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
              >
                <h2 className="text-xl font-medium">{project.title}</h2>
                {project.summary ? (
                  <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                    {project.summary}
                  </p>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Artists</h1>
        {artists.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">No artists yet.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {artists.map((artist) => (
            <li key={artist._id}>
              <Link
                href={`/artists/${artist._id}`}
                className="block rounded-lg border border-black/[.08] p-4 transition-colors hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
              >
                <h2 className="text-xl font-medium">{artist.name}</h2>
                {artist.description ? (
                  <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                    {artist.description}
                  </p>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
      </div>
    </main>
  );
}
