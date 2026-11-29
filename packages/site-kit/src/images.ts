// The mock/real image pipeline, shared by every site that has one.
//
//   "mock" (default) → committed SVG placeholders in  public/images/<name>.svg
//   "real"           → git-ignored real photos in     public/images/real/<name>.<ext>
//
// Components and content reference images by their logical base name
// (e.g. "hero", "gallery-01"), so switching sources never edits a path.
//
// What differs per site is *data*, not logic: which logical names actually have
// a real photo, and what extension those photos use. Each site therefore keeps
// a small `src/content/images.ts` that calls `createImages()` with its own
// values and re-exports the result.

import { withBase } from "./url";

type NodeProcess = {
  cwd(): string;
  env: Record<string, string | undefined>;
  getBuiltinModule(id: "node:fs"): { existsSync(path: string): boolean };
  emitWarning(message: string): void;
};

/**
 * The photos are git-ignored, so a fresh checkout has none, and the
 * 2026-11 releases shipped `<img>` tags pointing at files that were never
 * copied. At build time a listed name without its file falls back to the mock
 * with a warning; a deploy sets `REQUIRE_REAL_PHOTOS=1` to fail instead.
 */
function dropMissingPhotos(real: Set<string>, realExt: string): void {
  const proc = (globalThis as { process?: NodeProcess }).process;
  if (!proc?.getBuiltinModule) return;
  const fs = proc.getBuiltinModule("node:fs");
  const missing = [...real].filter((name) => !fs.existsSync(`${proc.cwd()}/public/images/real/${name}.${realExt}`));
  if (missing.length === 0) return;
  const message = `Real photos missing from public/images/real/: ${missing.map((n) => `${n}.${realExt}`).join(", ")}`;
  if (proc.env.REQUIRE_REAL_PHOTOS === "1") throw new Error(`${message}. Copy them in before deploying.`);
  proc.emitWarning(`${message}. Using the mock placeholders for them.`);
  for (const name of missing) real.delete(name);
}

export type ImageSource = "mock" | "real";

/** The source this build is using. Set `PUBLIC_IMAGE_SOURCE=real` to flip it. */
export const IMAGE_SOURCE: ImageSource =
  (import.meta.env.PUBLIC_IMAGE_SOURCE as string | undefined) === "real" ? "real" : "mock";

export type CreateImagesOptions = {
  /**
   * Logical names that actually have a real photo in `public/images/real/`.
   * When the source is "real", only these resolve to the real file; every other
   * name falls back to its committed SVG mock so nothing 404s.
   */
  hasReal?: Iterable<string>;
  /** Extension of the real photos. Defaults to "jpeg". */
  realExt?: string;
  /** Extension of the committed placeholders. Defaults to "svg". */
  mockExt?: string;
};

/**
 * Build a site's `img()` resolver.
 *
 *   img("gallery-01") → "/images/real/gallery-01.jpeg"  (real source, has photo)
 *   img("hero")       → "/images/hero.svg"              (real source, no photo)
 *   img("hero")       → "/images/hero.svg"              (mock source)
 */
export function createImages(options: CreateImagesOptions = {}) {
  const { hasReal = [], realExt = "jpeg", mockExt = "svg" } = options;
  const real = new Set(hasReal);
  if (IMAGE_SOURCE === "real" && import.meta.env.SSR) dropMissingPhotos(real, realExt);

  return function img(name: string): string {
    if (IMAGE_SOURCE === "real" && real.has(name)) {
      return withBase(`/images/real/${name}.${realExt}`);
    }
    return withBase(`/images/${name}.${mockExt}`);
  };
}
