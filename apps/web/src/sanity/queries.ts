import { defineQuery } from "next-sanity";

export const PROJECTS_QUERY = defineQuery(
  `*[_type == "project" && defined(slug.current)] | order(_createdAt desc){
    _id,
    title,
    slug,
    summary
  }`,
);

export const PROJECT_QUERY = defineQuery(
  `*[_type == "project" && slug.current == $slug][0]{
    _id,
    title,
    summary,
    role,
    url,
    body
  }`,
);

export const ARTISTS_QUERY = defineQuery(
  `*[_type == "artist"]{
    _id,
    name,
    description
  }`,
);

export const ARTIST_QUERY = defineQuery(
  `*[_type == "artist" && _id == $_id][0]{
    _id,
    name,
    description,
    photo
  }`,
);