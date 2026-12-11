/**
 * The downloadable beta. `release.json` is written by `tools/website-release.mjs`
 * in the private repository from the packaging manifest, so the sizes and
 * SHA-256 sums on the Download page always match the files on the GitHub release.
 * While `published` is false the page shows no download links.
 */
import data from "./release.json";

export interface ReleaseFile {
  kind: "installer" | "portable";
  file: string;
  bytes: number;
  sha256: string;
}

export const RELEASE = data as {
  version: string;
  buildDate: string;
  published: boolean;
  repo: string;
  tag: string;
  files: ReleaseFile[];
};

const assetBase = `https://github.com/${RELEASE.repo}/releases/download/${RELEASE.tag}`;

export const releaseUrl = `https://github.com/${RELEASE.repo}/releases/tag/${RELEASE.tag}`;
export const sumsUrl = `${assetBase}/SHA256SUMS.txt`;
export const assetUrl = (file: string) => `${assetBase}/${file}`;

export const installer = RELEASE.files.find((f) => f.kind === "installer");
export const portable = RELEASE.files.find((f) => f.kind === "portable");

/** "300.3 MB" (decimal megabytes, as Windows Explorer shows download sizes). */
export function formatSize(bytes: number): string {
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}
