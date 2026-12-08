import { describe, expect, test, vi } from 'vitest';
import { html, render } from 'lit';

import { SharingProvider } from './sharing-provider';
import { ViewableFilesProvider } from './viewable-files-provider';
import { fakeBookReader, sampleItem } from './bookreader.test-helper';
import type { FakeBookReader } from './bookreader.test-helper';
import type { BookReaderUrlPluginInterface } from './bookreader-interface';

const files = {
  b: {
    url_path: '/details/x/b',
    image: '',
    title: 'Beta',
    author: '',
    file_subprefix: 'b',
    file_source: 'b',
    orig_sort: 0,
  },
  a: {
    url_path: '/details/x/a',
    image: '',
    title: 'Alpha',
    author: '',
    file_subprefix: 'a',
    file_source: 'a',
    orig_sort: 1,
  },
};

function config(
  bookreader: FakeBookReader = Object.assign(fakeBookReader(), {
    subPrefix: 'sub',
  }),
  extra: Record<string, unknown> = {},
) {
  return {
    baseHost: 'archive.org',
    bookreader,
    item: sampleItem,
    signedIn: false,
    isAdmin: false,
    onProviderChange: vi.fn(),
    ...extra,
  };
}

describe('SharingProvider', () => {
  test('builds the share panel from the item, using the first creator', () => {
    const provider = new SharingProvider(config());
    const host = document.createElement('div');
    render(provider.component, host);
    const panel = host.querySelector('ia-itemnav-share-panel') as unknown as {
      identifier: string;
      creator: string;
      description: string;
      fileSubPrefix: string;
      type: string;
    };

    expect(provider.id).to.equal('share');
    expect(panel.identifier).to.equal('sample-book');
    expect(panel.creator).to.equal('An Author');
    expect(panel.description).to.equal('A Sample Book');
    expect(panel.fileSubPrefix).to.equal('sub');
    expect(panel.type).to.equal('book');
  });
});

describe('ViewableFilesProvider', () => {
  function build(urlPlugin?: BookReaderUrlPluginInterface) {
    const bookreader = fakeBookReader({
      enableMultipleBooks: true,
      multipleBooksList: { by_subprefix: files },
    });
    bookreader.urlPlugin = urlPlugin;
    const send_event = vi.fn();
    const onProviderChange = vi.fn();
    const provider = new ViewableFilesProvider({
      ...config(bookreader),
      analytics: { send_event },
      onProviderChange,
    });
    return { provider, send_event, onProviderChange, bookreader };
  }

  test('lists the volumes and tells the shell', () => {
    const { provider, onProviderChange, bookreader } = build();

    expect(provider.id).to.equal('volumes');
    expect(provider.label).to.equal('Viewable files (2)');
    expect(provider.panel.fileList.length).to.equal(2);
    expect(onProviderChange).toHaveBeenCalledWith(bookreader);
  });

  test('sorts, reports the sort, and writes it to the url', async () => {
    const urlPlugin = {
      pullFromAddressBar: vi.fn(),
      getUrlParam: vi.fn(),
      setUrlParam: vi.fn(),
      removeUrlParam: vi.fn(),
    };
    const { provider, send_event, onProviderChange } = build(urlPlugin);
    onProviderChange.mockClear();

    provider.sortFilesComponent.sortVolumes('title_asc');
    await vi.waitFor(() => expect(onProviderChange).toHaveBeenCalled());

    expect(provider.panel.fileList.map(f => f.title)).to.deep.equal([
      'Alpha',
      'Beta',
    ]);
    expect(urlPlugin.setUrlParam).toHaveBeenCalledWith('sort', 'title_asc');
    expect(send_event).toHaveBeenCalledWith(
      'BookReader',
      'VolumesSort|title_asc',
      window.location.pathname,
    );

    provider.sortFilesComponent.sortVolumes('default');
    await vi.waitFor(() =>
      expect(urlPlugin.removeUrlParam).toHaveBeenCalledWith('sort'),
    );
  });

  test('starts with the sort order in the url', () => {
    const { provider } = build({
      pullFromAddressBar: vi.fn(),
      getUrlParam: () => 'title_desc',
      setUrlParam: vi.fn(),
      removeUrlParam: vi.fn(),
    });

    expect(provider.sortOrderBy).to.equal('title_desc');
    expect(provider.panel.fileList.map(f => f.title)).to.deep.equal([
      'Beta',
      'Alpha',
    ]);
  });

  test('renders in a template', () => {
    const { provider } = build();
    const host = document.createElement('div');
    render(html`${provider.actionButton}${provider.component}`, host);

    expect(host.querySelector('ia-itemnav-sort-files-button')).to.exist;
    expect(host.querySelector('ia-itemnav-viewable-files-panel')).to.exist;
  });
});
