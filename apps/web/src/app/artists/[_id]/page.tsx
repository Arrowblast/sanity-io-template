'use cache'


export const instant = false
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { sanityFetch } from "@/sanity/live";
import { ARTIST_QUERY } from "@/sanity/queries";
import { Suspense, useCallback } from "react";
import { urlFor } from "@/sanity/image";

export default async function ArtistPage({
    params,
}: {
    params: Promise<{ _id: string }>;
}) {
    const fetchArtists = useCallback(async () => {
        return await sanityFetch({
            query: ARTIST_QUERY,
            params: await params,
        });
    }, [params]);

    const fetchImageUrl = useCallback(async () => {
        return photo?.asset ? urlFor(photo?.asset)
        .height(310)
        .width(550)
        .quality(80)
        .auto("format")
        .url()
        : "https://placehold.co/550x310/png"
    }, []);

    const artist = (await fetchArtists()).data;


    if (!artist) {
        notFound();
    }
    const {
        name,
        description,
        photo
    } = artist;

    const imageUrl = "https://placehold.co/550x310/png";
    const photoUrl = await fetchImageUrl();

    return (
        <Suspense fallback={<div className="text-gray-600 dark:text-gray-400">Loading artist details…</div>}>
            <main className="container mx-auto grid gap-12 p-12">
                <div className="mb-4">
                    <Link
                        href="/"
                        className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    >
                        ← Back to home
                    </Link>
                    <div className="grid items-top gap-12 sm:grid-cols-2">
                        <Suspense fallback={<div className="text-gray-600 dark:text-gray-400">Loading artist photo…</div>}>
                            <Image
                                src={photoUrl}
                                alt={name || "Artist"}
                                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full"
                                height={310}
                                width={550}
                                style={{ maxWidth: "100%", height: "auto" }}
                            />
                        </Suspense>
                        <div className="flex flex-col justify-center space-y-4">
                            <div className="space-y-4">
                                {name ? (
                                    <h1 className="text-4xl font-bold tracking-tighter mb-8 text-gray-900 dark:text-white">
                                        {name}
                                    </h1>
                                ) : null}
                                {description ? (
                                    <dl className="grid grid-cols-2 gap-1 text-sm font-medium sm:gap-2 lg:text-base text-gray-700 dark:text-gray-300">
                                        <dd className="font-semibold text-gray-900 dark:text-white">
                                            Description
                                        </dd>
                                        <dt>{description}</dt>
                                    </dl>
                                ) : null}
                            </div>
                            <a
                                className="flex items-center justify-center rounded-md bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 p-4 text-white transition-colors"
                                href={'/'}
                            >
                                Buy Tickets
                            </a>
                        </div>
                    </div>

                </div>
            </main>
        </Suspense>
    );
}