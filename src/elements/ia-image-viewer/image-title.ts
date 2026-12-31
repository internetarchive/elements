import type { ImageViewerImage } from './models';

/** A file name with its folders and extension taken off. */
export function fileNameTitle(name: string): string {
  const file = name.slice(name.lastIndexOf('/') + 1);
  const dot = file.lastIndexOf('.');
  const stem = dot > 0 ? file.slice(0, dot) : file;
  return stem.replace(/[\s_]+/g, ' ').trim() || file;
}

/** What to caption an image with: its own title, or else its file name. */
export function imageTitle({ title, name }: ImageViewerImage): string {
  return title?.trim() || fileNameTitle(name);
}
