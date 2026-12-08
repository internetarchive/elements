export interface IaItemMetadata {
  title: string;
  identifier: string;
}

export type BRImageInfo = {
  height: number;
  width: number;
  leafNum: number;
  pageSide: 'R' | 'L';
  pageType: 'Normal' | string;
  uri: string;
};

export type BookManifest = {
  data: {
    streamOnly: boolean;
    isRestricted: boolean;
    id: IaItemMetadata['identifier'];
    subPrefix: IaItemMetadata['identifier'] | string; // sub file path
    bookUrl: string;
  };
  brOptions: {
    data: [[BRImageInfo] | [BRImageInfo, BRImageInfo]];
  };
  metadata: object;
};
