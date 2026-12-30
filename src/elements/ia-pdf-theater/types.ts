import type { ViewableFileInfo } from '@src/elements/ia-item-navigator/menus/models';

/**
 * The subset of an archive.org file entry pdf-theater needs. Deliberately
 * narrower than @internetarchive/metadata-service's `File` so this component
 * doesn't have to take on that package as a dependency just for field access.
 */
export interface PdfSourceFile {
  name: string;
  title?: string;
  format?: string;
  source?: string;
  size?: string | number;
}

export interface NeededFileXMLInfo {
  name: string;
  source: string;
  size: string;
}

/**
 * A viewable PDF file/volume, extended with the raw size info pdf-theater
 * needs for its size-gated display — `ViewableFileInfo` itself carries no
 * size field, since the shared viewable-files panel doesn't need one.
 */
export interface PdfBookLikeFile extends ViewableFileInfo {
  file_format: string;
  raw: NeededFileXMLInfo;
}

/**
 * The subset of offshoot's item metadata pdf-theater needs for the share
 * panel's attribution line. Deliberately narrower than offshoot's own
 * `ItemDetails` type, which lives at an offshoot-internal path and can't be
 * depended on from elements.
 */
export interface PdfTheaterItemDetails {
  public_metadata?: {
    creator?: string;
    uploader?: string;
  };
}

/**
 * Fired when the user picks a different viewable file. pdf-theater doesn't
 * touch the URL itself — a host page's own adapter listens for this and
 * updates the browser URL in whatever scheme it uses (offshoot's is
 * `/details/:identifier/:fileSource`), then feeds the result back in through
 * `activeFileSource`.
 */
export interface ActiveFileChangedDetail {
  identifier: string;
  fileSource: string;
}
