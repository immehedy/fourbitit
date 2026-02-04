import { groq } from "next-sanity";
import sanityClient from "./client";

export async function getCaseStudies() {
  const revalidate = 1; //Time interval
  return sanityClient.fetch(
    groq`*[_type == "project"] | order(_createdAt) [0...6] {
    name,
    title,
    slug,
    industry,
    url,
    location,
    'image': mainImage.asset->url,
  }`,
    { next: { revalidate } }
  );
}

export async function getCaseStudyBySlug(slug) {
  const revalidate = 1; //Time interval
  return sanityClient.fetch(
    groq`*[_type == "project" && slug.current == "${slug}"]{
    title,
    slug,
    industry,
    url,
    location,
    outcome, 
    product,
    challenges, 
    stack,
    'image': mainImage.asset->url,
    mainImage,
    name,
    clientName,
    clientTitle,
    feedback,
    job,
    features
}`,
    { next: { revalidate } }
  );
}
