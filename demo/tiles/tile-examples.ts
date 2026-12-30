/**
 * The home page's tiles: one line about each element or service, and a small
 * example of it. An element with no entry here still gets a tile, showing its
 * tag. Examples must not reach the network: use generated or bundled data.
 *
 * Inside an example, `fill` stretches to the stage's width and `row` lays
 * things out side by side.
 */
import { html, type TemplateResult } from 'lit';
import arrowMp3 from '@src/elements/ia-audio-element/assets/arrow.mp3';
import favoriteIcon from '@src/elements/ia-icon/favorite.svg';

export interface TileExample {
  /** One short line about what it's for. */
  blurb: string;
  /** Loads the modules the example needs. */
  load?: () => Promise<unknown>;
  render: () => TemplateResult;
  /** The width in pixels to lay the example out at before scaling it down. */
  width?: number;
  /**
   * For an example too big to read when shrunk to fit: show part of it at
   * `zoom`, centred on `x` pixels across it, or from its left edge.
   */
  crop?: { zoom: number; x?: number };
}

const svgUrl = (body: string, viewBox: string): string =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${viewBox.split(' ')[2]}" height="${viewBox.split(' ')[3]}">${body}</svg>`,
  )}`;

/** A flat color card with a word on it, standing in for a scan. */
const page = (label: string, color: string): string =>
  svgUrl(
    `<rect width="800" height="600" fill="${color}"/>` +
      `<text x="400" y="330" font-family="serif" font-size="90" fill="#fff" text-anchor="middle">${label}</text>`,
    '0 0 800 600',
  );

const blank = svgUrl('', '0 0 1 1');

/** The dark surface the light-on-dark elements are designed to sit on. */
const dark = (body: TemplateResult): TemplateResult =>
  html`<div
    class="fill"
    style="background: #222; color: #fff; padding: 12px; border-radius: 4px"
  >
    ${body}
  </div>`;

const waveform = svgUrl(
  Array.from({ length: 100 }, (_, i) => {
    const h = Math.max(
      6,
      Math.abs(Math.sin(i / 3) * 40 + Math.sin(i / 11) * 45),
    );
    return `<rect x="${i * 4}" y="${50 - h / 2}" width="2" height="${h}" fill="#151515"/>`;
  }).join(''),
  '0 0 400 100',
);

/** The same shape cut out of black, the way an item's waveform image is. */
const audioWaveform = svgUrl(
  `<path fill-rule="evenodd" d="M0 0H400V60H0Z${Array.from(
    { length: 100 },
    (_, i) => {
      const h = 4 + Math.abs(Math.sin(i / 3) * 24 + Math.sin(i / 11) * 24);
      return `M${i * 4} ${30 - h / 2}h3v${h}h-3Z`;
    },
  ).join('')}"/>`,
  '0 0 400 60',
);

const IMAGES = [
  { name: 'one.svg', title: 'First page', url: page('Page 1', '#1b3a5c') },
  { name: 'two.svg', title: 'Second page', url: page('Page 2', '#2c4a3a') },
];

const LINES = [
  'Good evening, and welcome to the programme.',
  'Tonight we look back at the early days of radio.',
  'The first broadcast went out in 1922.',
  'It reached a few hundred listeners.',
  'By the end of the decade, millions tuned in.',
];

async function transcript() {
  const { TranscriptConfig, TranscriptEntryConfig } = await import(
    '@src/elements/ia-transcript-view/models'
  );
  return new TranscriptConfig(
    LINES.map(
      (text, i) =>
        new TranscriptEntryConfig(i, i * 6, i * 6 + 5, text, false, undefined),
    ),
  );
}

/** A tile for something with no UI: the call, and what comes back. */
function code(blurb: string, call: string, result: string): TileExample {
  return {
    blurb,
    width: 300,
    render: () =>
      html`<pre class="fill">
${call}
<span class="muted">${result}</span></pre>`,
  };
}

// Data built when an example loads, since building it needs the element's
// own modules.
let transcriptData: unknown;
let reviewData: unknown[] = [];
let feedback: { service: unknown; recaptcha: unknown; observer: unknown };
let modalConfig: unknown;

export const TILE_EXAMPLES: Readonly<Record<string, TileExample>> = {
  'ia-button': {
    blurb: 'Buttons in the IA styles.',
    load: () => import('@src/elements/ia-button/ia-button'),
    render: () =>
      html`<div class="row">
        <ia-button>Borrow</ia-button>
        <ia-button class="ia-button secondary">Cancel</ia-button>
      </div>`,
  },
  'ia-book-actions': {
    blurb: 'Borrow, browse and waitlist controls for a book.',
    load: () => import('@src/elements/ia-book-actions/ia-book-actions'),
    width: 460,
    render: () =>
      html`<ia-book-actions
        class="fill"
        .identifier=${'demo-book'}
        .bookTitle=${'Goody Two-Shoes'}
        .loaderIcon=${blank}
        .lendingStatus=${{
          is_lendable: true,
          available_to_browse: true,
          available_to_borrow: true,
          max_browsable_copies: 1,
          max_borrowable_copies: 1,
          max_lendable_copies: 1,
        }}
      ></ia-book-actions>`,
  },
  'ia-clearable-text-input': {
    blurb: 'A text field with a clear button.',
    load: () =>
      import('@src/elements/ia-clearable-text-input/ia-clearable-text-input'),
    width: 260,
    render: () =>
      html`<ia-clearable-text-input
        class="fill"
        forceClearButton
        .value=${'grateful dead'}
      ></ia-clearable-text-input>`,
  },
  'ia-combo-box': {
    blurb: 'A select you can type into.',
    load: () => import('@src/elements/ia-combo-box/ia-combo-box'),
    width: 260,
    render: () =>
      html`<ia-combo-box
        placeholder="Choose a color…"
        .options=${['Red', 'Green', 'Blue'].map(text => ({ id: text, text }))}
      >
        <span slot="label">Color</span>
      </ia-combo-box>`,
  },
  'ia-dropdown': {
    blurb: 'A menu that drops from a button.',
    load: () => import('@src/elements/ia-dropdown/ia-dropdown'),
    width: 220,
    render: () =>
      dark(
        html`<div style="height: 150px">
          <ia-dropdown
            open
            displayCaret
            includeSelectedOption
            selectedOption="texts"
            .options=${[
              { id: 'texts', label: 'Books' },
              { id: 'audio', label: 'Audio' },
              { id: 'movies', label: 'Video' },
            ]}
          >
            <span slot="dropdown-label">Media type</span>
          </ia-dropdown>
        </div>`,
      ),
  },
  'ia-dropdown-search-bar': {
    blurb: 'Search with a category picker.',
    load: () =>
      import('@src/elements/ia-dropdown-search-bar/ia-dropdown-search-bar'),
    width: 380,
    render: () =>
      html`<ia-dropdown-search-bar
        class="fill"
        placeholder="Search"
        selectedCategory="all"
        .categories=${[{ id: 'all', label: 'All' }]}
      ></ia-dropdown-search-bar>`,
  },
  'ia-expandable-search-bar': {
    blurb: 'A search field with quick picks.',
    load: () =>
      import('@src/elements/ia-expandable-search-bar/ia-expandable-search-bar'),
    width: 300,
    render: () =>
      dark(
        html`<ia-expandable-search-bar
          .quickSearches=${[{ displayText: 'apollo 11' }]}
        ></ia-expandable-search-bar>`,
      ),
  },
  'ia-histogram-date-range': {
    blurb: 'Pick a date range from a histogram.',
    load: () =>
      import('@src/elements/ia-histogram-date-range/ia-histogram-date-range'),
    width: 220,
    render: () =>
      html`<ia-histogram-date-range
        style="--histogramDateRangeInputWidth: 46px"
        minDate="1975"
        maxDate="2025"
        binSnapping="year"
        .bins=${[3, 8, 15, 40, 90, 130, 175, 140, 95, 60, 30, 12, 4]}
      ></ia-histogram-date-range>`,
  },
  'ia-otp-input': {
    blurb: 'Boxes for a one-time code.',
    load: () => import('@src/elements/ia-otp-input/ia-otp-input'),
    width: 160,
    render: () =>
      html`<ia-otp-input style="--ia-theme-font-size-lg: 20px"></ia-otp-input>`,
  },
  'ia-donation-edit-donation': {
    blurb: 'Choose a donation amount and how often.',
    load: () =>
      import(
        '@src/elements/ia-donation-form/form-elements/ia-donation-edit-donation'
      ),
    width: 300,
    render: () =>
      html`<ia-donation-edit-donation
        class="fill"
      ></ia-donation-edit-donation>`,
  },
  'ia-donation-form-controller': {
    blurb: 'The whole donation form and payment flow.',
    load: () =>
      import(
        '@src/elements/ia-donation-form/form-elements/ia-donation-section'
      ),
    width: 300,
    render: () =>
      html`${['Choose an amount', 'Add your details', 'Pay your way'].map(
        (step, i) =>
          html`<ia-donation-section
            class="fill"
            sectionBadge=${i + 1}
            headline=${step}
          ></ia-donation-section>`,
      )}`,
  },
  'ia-donation-section': {
    blurb: 'A numbered step in the donation form.',
    load: () =>
      import(
        '@src/elements/ia-donation-form/form-elements/ia-donation-section'
      ),
    width: 300,
    render: () =>
      html`<ia-donation-section
        class="fill"
        sectionBadge="1"
        headline="Choose a frequency"
      >
        <p style="margin: 0">Your step's content goes here.</p>
      </ia-donation-section>`,
  },
  'ia-otp-form': {
    blurb: 'One-time code entry, with resend.',
    load: () => import('@src/elements/ia-otp-form/ia-otp-form'),
    width: 200,
    render: () =>
      html`<ia-otp-form
        class="fill"
        style="--ia-theme-font-size-lg: 20px"
      ></ia-otp-form>`,
  },
  'ia-userlist-settings': {
    blurb: 'Create or edit a user list.',
    load: () =>
      import('@src/elements/ia-userlist-settings/ia-userlist-settings'),
    width: 340,
    render: () =>
      html`<ia-userlist-settings
        class="fill"
        .autoFocusListName=${false}
      ></ia-userlist-settings>`,
  },
  'ia-wayback-search-form': {
    blurb: 'The Wayback Machine search box.',
    load: () =>
      import('@src/elements/ia-wayback-search-form/ia-wayback-search-form'),
    width: 520,
    render: () =>
      html`<ia-wayback-search-form class="fill"></ia-wayback-search-form>`,
  },
  'ia-item-navigator': {
    blurb: 'The item page theater and side menu.',
    load: () => import('@src/elements/ia-item-navigator/ia-item-navigator'),
    width: 300,
    render: () =>
      html`<div class="fill" style="height: 170px; background: #000">
        <ia-item-navigator
          style="display: block; height: 100%"
          identifier="demo"
          loaded
          mediatype="texts"
          menuOpened
          openMenu="about"
          .menuContents=${[
            {
              id: 'about',
              label: 'About this book',
              icon: html``,
              identifier: 'demo',
              baseHost: '',
              subPrefix: '',
              component: html`<p style="padding: 0 12px">
                Goody Two-Shoes. A children’s story from 1765.
              </p>`,
            },
          ]}
        >
          <img
            slot="main"
            alt=""
            src=${IMAGES[0].url}
            style="width: 100%; height: 170px; object-fit: contain"
          />
        </ia-item-navigator>
      </div>`,
  },
  'ia-item-title-bar': {
    blurb: 'An item’s title and links over its viewer.',
    load: () => import('@src/elements/ia-item-title-bar/ia-item-title-bar'),
    width: 340,
    render: () =>
      dark(
        html`<ia-item-title-bar class="fill" identifier="goody">
          Goody Two-Shoes
        </ia-item-title-bar>`,
      ),
  },
  'ia-topnav': {
    blurb: 'The archive.org top navigation.',
    load: () => import('@src/elements/ia-topnav/ia-topnav'),
    width: 900,
    crop: { zoom: 1 },
    render: () =>
      html`<div class="fill" style="height: 56px">
        <ia-topnav></ia-topnav>
      </div>`,
  },
  'ia-audio-element': {
    blurb: 'Audio playback you can drive from code.',
    load: () => import('@src/elements/ia-audio-element/ia-audio-element'),
    width: 300,
    render: () =>
      html`<ia-audio-element
        class="fill"
        showControls
        .sources=${[{ url: arrowMp3, mimetype: 'audio/mpeg' }]}
      ></ia-audio-element>`,
  },
  'ia-image-viewer': {
    blurb: 'Zoomable images with a filmstrip.',
    load: () => import('@src/elements/ia-image-viewer/ia-image-viewer'),
    width: 480,
    render: () =>
      html`<div class="fill" style="height: 300px; background: #222">
        <ia-image-viewer
          style="display: block; height: 100%"
          .images=${IMAGES}
        ></ia-image-viewer>
      </div>`,
  },
  'ia-playback-controls': {
    blurb: 'Play, skip, speed and volume.',
    load: () =>
      import('@src/elements/ia-playback-controls/ia-playback-controls'),
    width: 340,
    render: () => dark(html`<ia-playback-controls></ia-playback-controls>`),
  },
  'ia-radio-player': {
    blurb: 'A broadcast player with transcript search.',
    load: async () => {
      transcriptData = await transcript();
      await import('@src/elements/ia-radio-player/ia-radio-player');
    },
    width: 640,
    crop: { zoom: 0.6 },
    render: () =>
      dark(
        html`<ia-radio-player
          class="fill"
          .config=${{
            title: 'The Early Days of Radio',
            date: 'Broadcast 14 March 1958',
            logoUrl: page('Radio', '#2c2c2c'),
            waveformUrl: waveform,
            audioSources: [],
          }}
          .transcriptConfig=${transcriptData}
        ></ia-radio-player>`,
      ),
  },
  'ia-av-player': {
    blurb: 'An audio player with a playlist.',
    load: () => import('@src/elements/ia-av-player/ia-av-player'),
    width: 560,
    render: () =>
      dark(
        html`<ia-av-player
          class="fill"
          .tracks=${['First track', 'Second track'].map((title, i) => ({
            id: title,
            title,
            duration: 95 + i * 40,
            sources: [{ url: arrowMp3, mimetype: 'audio/mpeg' }],
            waveformUrl: audioWaveform,
          }))}
        ></ia-av-player>`,
      ),
  },
  'ia-scrubber-bar': {
    blurb: 'A draggable progress bar with markers.',
    load: () => import('@src/elements/ia-scrubber-bar/ia-scrubber-bar'),
    width: 280,
    render: () =>
      html`<ia-scrubber-bar
        class="fill"
        expandSectionMarkers
        .value=${42}
        .sectionMarkerPercentages=${[8, 22, 37, 55, 78]}
      ></ia-scrubber-bar>`,
  },
  'ia-transcript-view': {
    blurb: 'A transcript that follows playback.',
    load: async () => {
      transcriptData = await transcript();
      await import('@src/elements/ia-transcript-view/ia-transcript-view');
    },
    width: 200,
    render: () =>
      html`<div class="fill" style="height: 104px; background: #222">
        <ia-transcript-view
          style="display: block; height: 100%"
          .config=${transcriptData}
          .currentTime=${13}
        ></ia-transcript-view>
      </div>`,
  },
  'ia-waveform-progress': {
    blurb: 'Playback progress on a waveform.',
    load: () =>
      import('@src/elements/ia-waveform-progress/ia-waveform-progress'),
    width: 300,
    render: () =>
      html`<ia-waveform-progress
        class="fill"
        style="height: 90px"
        .waveformUrl=${waveform}
        .percentComplete=${38}
      ></ia-waveform-progress>`,
  },
  'ia-donation-thermometer': {
    blurb: 'Progress toward a fundraising goal.',
    load: () =>
      import('@src/elements/ia-donation-thermometer/ia-donation-thermometer'),
    width: 340,
    render: () =>
      html`<ia-donation-thermometer
        class="fill"
        .currentAmount=${2_350_000}
        .goalAmount=${6_500_000}
      ></ia-donation-thermometer>`,
  },
  'ia-feature-feedback': {
    blurb: 'Ask people what they think of a feature.',
    load: async () => {
      const [{ MockFeatureFeedbackService }, mocks, resize] = await Promise.all(
        [
          import(
            '@src/elements/ia-feature-feedback/mocks/mock-feature-feedback-service'
          ),
          import(
            '@src/elements/ia-feature-feedback/mocks/mock-recaptcha-manager'
          ),
          import('@internetarchive/shared-resize-observer'),
          import('@src/elements/ia-feature-feedback/ia-feature-feedback'),
        ],
      );
      feedback = {
        service: new MockFeatureFeedbackService(),
        recaptcha: new mocks.MockRecaptchaManager(),
        observer: new resize.SharedResizeObserver(),
      };
    },
    width: 400,
    render: () =>
      html`<ia-feature-feedback
        displayMode="vote-prompt"
        featureIdentifier="demo-feature"
        .featureFeedbackService=${feedback.service}
        .recaptchaManager=${feedback.recaptcha}
        .resizeObserver=${feedback.observer}
      ></ia-feature-feedback>`,
  },
  'ia-status-indicator': {
    blurb: 'Loading, success and error states.',
    load: () => import('@src/elements/ia-status-indicator/ia-status-indicator'),
    width: 260,
    render: () => {
      const still = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      return html`<div
        class="row"
        style="--ia-theme-icon-width: 56px; --icon-width: 56px"
      >
        <ia-status-indicator
          style="width: 56px"
          mode=${still ? 'ready' : 'loading'}
          mediatype="texts"
        ></ia-status-indicator>
        <ia-status-indicator
          style="width: 56px"
          mode="success"
        ></ia-status-indicator>
        <ia-status-indicator
          style="width: 56px"
          mode="error"
        ></ia-status-indicator>
      </div>`;
    },
  },
  'ia-infinite-scroller': {
    blurb: 'A grid that renders only what’s on screen.',
    load: () =>
      import('@src/elements/ia-infinite-scroller/ia-infinite-scroller'),
    width: 320,
    render: () =>
      html`<div class="fill" style="height: 168px; overflow: hidden">
        <ia-infinite-scroller
          style="--infiniteScrollerCellMinWidth: 80px; --infiniteScrollerCellMinHeight: 80px; --infiniteScrollerRowGap: 8px; --infiniteScrollerColGap: 8px"
          .itemCount=${12}
          .cellProvider=${{
            cellForIndex: (i: number) =>
              html`<div
                style="display: grid; place-items: center; height: 80px; border: 1px solid #c5d1df; border-radius: 4px; background: #fff; color: #194880; font-size: 20px"
              >
                ${i + 1}
              </div>`,
          }}
        ></ia-infinite-scroller>
      </div>`,
  },
  'ia-reviews': {
    blurb: 'An item’s reviews and the review form.',
    load: async () => {
      const { Review } = await import('@internetarchive/metadata-service');
      reviewData = [
        new Review({
          stars: 5,
          reviewtitle: 'A favourite',
          reviewbody: 'I come back to this one every year.',
          reviewer: 'Eli Marsh',
          reviewdate: '2026-04-11',
          createdate: '2026-04-11',
        }),
      ];
      await import('@src/elements/ia-reviews/ia-reviews');
    },
    width: 360,
    render: () =>
      html`<ia-reviews
        class="fill"
        identifier="demo"
        bypassRecaptcha
        displayReviewsByDefault
        .reviews=${reviewData}
      ></ia-reviews>`,
  },
  'modal-manager': {
    blurb: 'Modal dialogs, one at a time.',
    load: async () => {
      const [{ ModalConfig }] = await Promise.all([
        import('@src/elements/modal-manager/modal-config'),
        import('@src/elements/modal-manager/ia-modal-manager-template'),
      ]);
      modalConfig = new ModalConfig({
        title: html`Sign up`,
        headline: html`You’re almost there`,
        message: html`Check your email to finish.`,
      });
    },
    width: 380,
    render: () =>
      html`<ia-modal-manager-template
        class="fill"
        .config=${modalConfig}
      ></ia-modal-manager-template>`,
  },
  'ia-icon': {
    blurb: 'Show any SVG as a sized icon.',
    load: () => import('@src/elements/ia-icon/ia-icon'),
    render: () =>
      html`<div class="row" style="--ia-theme-icon-width: 48px">
        <ia-icon src=${favoriteIcon}></ia-icon>
      </div>`,
  },
  'ia-icon-gallery': {
    blurb: 'Every icon the library ships.',
    load: () => import('@src/elements/ia-icon/ia-icon'),
    width: 260,
    render: () => {
      const icons = Object.values(
        import.meta.glob('../../icons/*.svg', {
          eager: true,
          query: '?url',
          import: 'default',
        }) as Record<string, string>,
      ).slice(0, 18);
      return html`<div
        class="row fill"
        style="gap: 16px; --ia-theme-icon-width: 24px"
      >
        ${icons.map(src => html`<ia-icon src=${src}></ia-icon>`)}
      </div>`;
    },
  },
  'ia-sr-only-text': {
    blurb: 'Text for screen readers only.',
    load: () => import('@src/elements/ia-sr-only-text/ia-sr-only-text'),
    width: 260,
    render: () =>
      html`<div class="row">
        <span
          style="border: 1px solid #c5d1df; border-radius: 4px; padding: 6px 14px; font-size: 20px"
          >★</span
        >
        <span class="muted">reads as “Add to favorites”</span>
        <ia-sr-only-text>Add to favorites</ia-sr-only-text>
      </div>`,
  },
  'ia-snow': {
    blurb: 'Falling snowflakes for the holidays.',
    load: () => import('@src/labs/ia-snow/ia-snow'),
    width: 340,
    render: () => html`<ia-snow></ia-snow>`,
  },

  'analytics-manager': code(
    'Send sampled analytics events.',
    "analytics.sendEvent({\n  category: 'demo',\n  action: 'click',\n});",
    '// sent to archive.org analytics',
  ),
  'fetch-handler': code(
    'Fetch with retries and IA request options.',
    'const item = await fetchHandler\n  .fetchApiResponse(url);',
    '// parsed JSON, retried on 5xx',
  ),
  'field-parsers': code(
    'Turn raw metadata strings into typed values.',
    "new DurationParser()\n  .parseValue('1:02:03');",
    '// 3723',
  ),
  'item-metadata': code(
    'Typed access to an item’s metadata.',
    'item.metadata.title.value;\nitem.metadata.date.value;',
    "// 'Goody Two-Shoes', Date",
  ),
  'lazy-loader-service': code(
    'Load scripts and bundles once, when needed.',
    "await lazyLoader.loadScript({\n  src: '/sdk.js',\n});",
    '// resolves when it has run',
  ),
  'local-cache': code(
    'A small expiring cache in IndexedDB.',
    "await cache.set({\n  key: 'k', value: 42, ttl: 60,\n});",
    'await cache.get("k") // 42',
  ),
  'metadata-service': code(
    'Read and write item metadata.',
    "await metadataService\n  .fetchMetadata('goody');",
    '// { success: { metadata, files } }',
  ),
  'promised-singleton': code(
    'Create one shared instance, asynchronously.',
    'const db = new PromisedSingleton({\n  generator: openDatabase(),\n});',
    'await db.get() // same every time',
  ),
  'recaptcha-manager': code(
    'Load reCAPTCHA and run its challenges.',
    'const widget = await manager\n  .getRecaptchaWidget();\nawait widget.execute();',
    '// token',
  ),
  'result-type': code(
    'Return errors as values instead of throwing.',
    'const { success, error } =\n  divide(1, 0);',
    "// error.kind === 'divide-by-zero'",
  ),
  'search-service': code(
    'Run archive.org searches.',
    "await searchService.search({\n  query: 'collection:nasa',\n});",
    '// { success: { response } }',
  ),
  'user-service': code(
    'Who is signed in.',
    'await userService\n  .getLoggedInUser();',
    '// { success: { screenname } }',
  ),
  'userlist-service': code(
    'Create, edit and fill user lists.',
    "await lists.createList({\n  list_name: 'Favorites',\n});",
    '// { success: { id } }',
  ),
};
