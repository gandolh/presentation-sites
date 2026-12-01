import { withBase } from "./url";

type NodeProcess = {
  cwd(): string;
  env: Record<string, string | undefined>;
  getBuiltinModule(id: "node:fs"): { existsSync(path: string): boolean };
  emitWarning(message: string): void;
};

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

export const IMAGE_SOURCE: ImageSource =
  (import.meta.env.PUBLIC_IMAGE_SOURCE as string | undefined) === "real" ? "real" : "mock";

export type CreateImagesOptions = {
  hasReal?: Iterable<string>;
  realExt?: string;
  mockExt?: string;
};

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
