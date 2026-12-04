import type { GetStaticPaths } from "astro";
import { styleBySlug, type Style, type StyleSlug } from "../content/styles";
import { posts, type Post } from "../content/posts";
import { site } from "../content/site";

export { posts };

function style(slug: StyleSlug): Style {
  const found = styleBySlug.get(slug);
  if (!found) throw new Error(`No style entry for "${slug}" in styles.ts`);
  return found;
}

export function feedPage(slug: StyleSlug) {
  const s = style(slug);
  return {
    style: s,
    posts,
    title: `${site.name} — ${s.name}`,
    description: `${site.name}, rendered in ${s.name}. ${s.blurb}`,
  };
}

export const postPaths = (() =>
  posts.map((post) => ({
    params: { slug: post.slug },
    props: { post },
  }))) satisfies GetStaticPaths;

export function postPage(slug: StyleSlug, post: Post) {
  const s = style(slug);
  return {
    style: s,
    title: `${post.title} — ${site.name} (${s.name})`,
    description: post.dek,
  };
}

export function libraryPage(slug: StyleSlug) {
  const s = style(slug);
  return {
    style: s,
    title: `Library — ${site.name} (${s.name})`,
    description: `${site.name}'s components and screens, rendered in ${s.name}.`,
  };
}
