/** The items the demo can play, and the place its address points to. */
import { downloadUrl } from '@src/utils/download-url/download-url';

import { corsUrl } from './cors-url';
import type {
  AvArtwork,
  AvCaption,
  AvListTrack,
  AvMediaType,
  AvSource,
  AvTrack,
} from './models';
import testCard from './assets/test-card.webm';

import arrowMp3 from '@src/elements/ia-audio-element/assets/arrow.mp3';
import arrowOgg from '@src/elements/ia-audio-element/assets/arrow.ogg';
import springMp3 from '@src/elements/ia-audio-element/assets/spring.mp3';
import springOgg from '@src/elements/ia-audio-element/assets/spring.ogg';

/** A file in a public item, as an MP3 with an Ogg behind it */
const sources = (identifier: string, mp3: string, ogg: string) => [
  { url: downloadUrl(identifier, mp3), mimetype: 'audio/mpeg' },
  { url: downloadUrl(identifier, ogg), mimetype: 'audio/ogg' },
];

/**
 * A public video's MP4 files, smallest first, with each one's size. The items'
 * Ogg files are left out, since many browsers can't decode Theora.
 */
const videoSources = (identifier: string, base: string): AvSource[] =>
  (
    [
      ['_512kb.mp4', 'video/mp4', 320, 240],
      ['.mp4', 'video/mp4', 640, 480],
    ] as const
  ).map(([ending, mimetype, width, height]) => ({
    url: downloadUrl(identifier, `${base}${ending}`),
    mimetype,
    width,
    height,
  }));

/** A speech-to-text file in an item */
const aiCaptions = (identifier: string, file: string): AvCaption[] => [
  { url: corsUrl(identifier, file), label: 'English (AI)', lang: 'en' },
];

/** Sintel's subtitle files, each named for its language */
const SINTEL_CAPTIONS: [lang: string, label: string][] = [
  ['en', 'English'],
  ['de', 'Deutsch'],
  ['es', 'Español'],
  ['fr', 'Français'],
  ['it', 'Italiano'],
  ['nl', 'Nederlands'],
  ['pl', 'Polski'],
  ['pt', 'Português'],
  ['ru', 'Русский'],
];

/** File names, titles and lengths, from the item's metadata */
const HITCHCOCK_TRAILERS: [base: string, title: string, seconds: number][] = [
  ['1935The39Steps', 'The 39 Steps', 70],
  ['1940ForeignCorrespondent', 'Foreign Correspondent', 142],
  ['1940Rebecca', 'Rebecca', 141],
  ['1942Saboteur', 'Saboteur', 116],
  ['1943ShadowOfADoubt', 'Shadow of a Doubt', 83],
  ['1945Spellbound', 'Spellbound', 123],
  ['1946Notorious', 'Notorious', 123],
  ['1948Rope', 'Rope', 146],
  ['1950StageFright', 'Stage Fright', 165],
  ['1953IConfess', 'I Confess', 168],
  ['1954DialM', 'Dial M For Murder', 157],
  ['1954RearWindow', 'Rear Window', 163],
  ['1955ToCatchAThief', 'To Catch a Thief', 131],
  ['1956ManWhoKnewTooMuch', 'The Man Who Knew Too Much', 127],
  ['1956WrongMan', 'The Wrong Man', 147],
  ['1958Vertigo', 'Vertigo', 139],
  ['1959NorthByNorthwest', 'North by Northwest', 134],
  ['1960Psycho', 'Psycho', 390],
  ['1963TheBirds', 'The Birds', 312],
  ['1964Marnie', 'Marnie', 285],
  ['1966TornCurtain', 'Torn Curtain', 177],
  ['1969Topaz', 'Topaz', 183],
  ['1972Frenzy', 'Frenzy', 175],
  ['1976FamilyPlot', 'Family Plot', 74],
  ['1984HitchcockReissues', 'Alfred Hitchcock Classic Reissues 1984', 375],
];

const ART_OF_WAR: [file: string, title: string, seconds: number][] = [
  ['01-02', '1 Laying Plans - 2 Waging War', 506],
  ['03-04', '3 Attack By Stratagem - 4 Tactical Dispositions', 465],
  ['05-06', '5 Energy - 6 Weak Points and Strong', 636],
  ['07-08', '7 Maneuvering - 8 Variation in Tactics', 530],
  ['09-10', '9 The Army on the March - 10 Terrain', 882],
  ['11', '11 The Nine Situations', 776],
  ['12-13', '12 The Attack By Fire - 13 The Use of Spies', 539],
];

/** File numbers, titles and lengths, from the item's metadata */
const PRIDE_AND_PREJUDICE: [file: string, title: string, seconds: number][] = [
  ['01-03', 'Chapters 1-3', 1132],
  ['04-05', 'Chapters 4-5', 865],
  ['06', 'Chapter 6', 777],
  ['07', 'Chapter 7', 638],
  ['08', 'Chapter 8', 819],
  ['09', 'Chapter 9', 701],
  ['10-11', 'Chapters 10-11', 1563],
  ['12-13', 'Chapters 12-13', 901],
  ['14-15', 'Chapters 14-15', 997],
  ['16-17', 'Chapters 16-17', 1831],
  ['18-19', 'Chapters 18-19', 2853],
  ['20', 'Chapter 20', 750],
  ['21-22', 'Chapters 21-22', 1643],
  ['23-25', 'Chapters 23-25', 2269],
  ['26', 'Chapter 26', 740],
  ['27', 'Chapter 27', 419],
  ['28-29', 'Chapters 28-29', 1590],
  ['30', 'Chapter 30', 402],
  ['31', 'Chapter 31', 526],
  ['32-33', 'Chapters 32-33', 1140],
  ['34-35', 'Chapters 34-35', 2158],
  ['36-37', 'Chapters 36-37', 1414],
  ['38-39', 'Chapters 38-39', 1030],
  ['40-41', 'Chapters 40-41', 1677],
  ['42-43', 'Chapters 42-43', 2624],
  ['44-45', 'Chapters 44-45', 1470],
  ['46', 'Chapter 46', 1191],
  ['47-48', 'Chapters 47-48', 2320],
  ['49', 'Chapter 49', 935],
  ['50-51', 'Chapters 50-51', 1379],
  ['52-53f', 'Chapters 52-53', 2287],
  ['54', 'Chapter 54', 632],
  ['55', 'Chapter 55', 956],
  ['56-57', 'Chapters 56-57', 1714],
  ['58', 'Chapter 58', 908],
  ['59', 'Chapter 59', 919],
  ['60-61', 'Chapters 60-61', 1035],
];

/** A live concert, whose songs run into one another */
const CONCERT = 'jj2008-06-14.mk4';
const CONCERT_TRACKS: [file: string, title: string, seconds: number][] = [
  ['d1t01', 'Intro', 23],
  ['d1t02', 'All At Once', 256],
  ['d1t03', 'Better Together', 258],
  ['d1t04', 'Hope Your Not Alone', 240],
  ['d1t05', 'Taylor', 253],
  ['d1t06', 'Flake', 288],
  ['d1t07', 'Sleep Through The Static', 312],
  ['d1t08', 'Staple It Together $', 247],
  ['d1t09', 'Monsoon', 247],
  ['d1t10', 'Sitting, Waiting, Wishing', 235],
  ['d2t01', 'Go On', 312],
  ['d2t02', 'Bubble Toes', 313],
  ['d2t03', 'Wasting Time', 346],
  ['d2t04', 'Constellations *', 241],
  ['d2t05', 'Breakdown', 262],
  ['d2t06', 'Banana Pancakes', 213],
  ['d2t07', 'Same Girl', 148],
  ['d2t08', 'Horizon Has Been Defeated >', 173],
  ['d2t09', 'Mother and Child Reunion >', 89],
  ['d2t10', 'Good People', 204],
  ['d2t11', 'Inaudible Melodies', 233],
  ['d2t12', 'If I Had Eyes', 316],
];

/** A 78rpm side with a speech-to-text file of its words */
const MARY_OF_ARGYLE = {
  item: '78_mary-of-argyle_colin-omore-nelson-jefferys_gbia0079739a',
  base: "Mary of Argyle - Colin O'More - Nelson - Jefferys",
};

/** A JPEG in a public item, with its size */
const jpeg = (identifier: string, file: string, sizes: string): AvArtwork => ({
  src: downloadUrl(identifier, file),
  sizes,
  type: 'image/jpeg',
});

/** For items with no cover of their own */
const ARCHIVE_LOGO: AvArtwork[] = [
  {
    src: 'https://archive.org/offshoot_assets/apple-touch-icon.png',
    sizes: '180x180',
    type: 'image/png',
  },
  {
    src: 'https://archive.org/images/glogo.png',
    sizes: '79x79',
    type: 'image/png',
  },
];

/** A made-up waveform: black, with the audio's shape cut out of it */
const generatedWaveform = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="60" viewBox="0 0 800 60" preserveAspectRatio="none"><path fill-rule="evenodd" d="M0 0H800V60H0Z${Array.from(
    { length: 200 },
    (_, i) => {
      const h = 4 + Math.abs(Math.sin(i / 3) * 24 + Math.sin(i / 11) * 24);
      return `M${i * 4} ${30 - h / 2}h3v${h}h-3Z`;
    },
  ).join('')}"/></svg>`,
)}`;

/** A LibriVox chapter: MP3, then Ogg, with the Ogg's waveform */
const librivoxTrack = (
  identifier: string,
  file: string,
  title: string,
  duration: number,
): AvTrack => ({
  id: file,
  title,
  duration,
  sources: sources(identifier, `${file}_64kb.mp3`, `${file}.ogg`),
  waveformUrl: downloadUrl(identifier, `${file}.png`),
});

export interface DemoItem {
  /** The `item` parameter of the demo's address */
  key: string;
  name: string;
  albumTitle: string;
  /** The artist or creator */
  artist: string;
  /** For tracks with no picture of their own */
  artwork?: AvArtwork[];
  /** Audio unless set */
  mediaType?: AvMediaType;
  /**
   * The item whose thumbnails preview its videos. Each track's id is its video
   * file's path without the ending.
   */
  thumbnailsFrom?: string;
  /** The player's default unless set */
  transcriptLabel?: string;
  /** An HLS playlist of the tracks */
  hlsUrl?: string;
  tracks: AvTrack[];
}

export const STORY_ITEMS: DemoItem[] = [
  {
    key: 'album',
    name: 'Album',
    albumTitle: 'The Art of War',
    artist: 'Sun Tzu',
    artwork: [
      jpeg('art_of_war_librivox', 'Art_War_1107.jpg', '300x300'),
      jpeg('art_of_war_librivox', 'Art_War_1107_thumb.jpg', '192x192'),
    ],
    tracks: ART_OF_WAR.map(([number, title, duration]) =>
      librivoxTrack(
        'art_of_war_librivox',
        `art_of_war_${number}_sun_tzu`,
        title,
        duration,
      ),
    ),
  },
  {
    key: 'concert',
    name: 'Live concert (gapless)',
    albumTitle: 'Live at Bonnaroo Music Festival on 2008-06-14',
    artist: 'Jack Johnson',
    artwork: [jpeg(CONCERT, 'jack_thumb.jpg', '180x180')],
    hlsUrl: `https://archive.org/embed/${CONCERT}?HLS=1`,
    tracks: CONCERT_TRACKS.map(([number, title, duration]) => ({
      id: number,
      title,
      duration,
      sources: [
        {
          url: downloadUrl(CONCERT, `${CONCERT.split('.')[0]}${number}.mp3`),
          mimetype: 'audio/mpeg',
        },
      ],
      waveformUrl: downloadUrl(
        CONCERT,
        `${CONCERT.split('.')[0]}${number}.png`,
      ),
    })),
  },
  {
    key: 'single',
    name: 'Single track',
    albumTitle: 'I Have a Dream',
    artist: 'Dr. Martin Luther King Jr.',
    artwork: ARCHIVE_LOGO,
    tracks: [
      {
        id: 'MLKDream',
        title: 'I Have a Dream',
        duration: 987,
        sources: sources('MLKDream', 'MLKDream.mp3', 'MLKDream.ogg'),
        waveformUrl: downloadUrl('MLKDream', 'MLKDream.png'),
      },
    ],
  },
  {
    key: 'formats',
    name: 'Two formats',
    albumTitle: 'Democracy Now! November 25, 1997',
    artist: 'DN Studios',
    artwork: ARCHIVE_LOGO,
    tracks: (['mp3', 'ogg'] as const).map(format => ({
      id: format,
      title: `Democracy Now! (${format.toUpperCase()} only)`,
      duration: 3525,
      sources: [
        {
          url: downloadUrl('dn1997-1125', `dn1997-1125.${format}`),
          mimetype: format === 'mp3' ? 'audio/mpeg' : 'audio/ogg',
        },
      ],
      waveformUrl: downloadUrl('dn1997-1125', 'dn1997-1125.png'),
    })),
  },
  {
    key: 'long',
    name: 'Long album',
    albumTitle: 'Pride and Prejudice',
    artist: 'Jane Austen',
    artwork: [
      jpeg(
        'pride_and_prejudice_librivox',
        'Pride_Prejudice_1104.jpg',
        '300x300',
      ),
      jpeg(
        'pride_and_prejudice_librivox',
        'Pride_Prejudice_1104_thumb.jpg',
        '150x150',
      ),
    ],
    tracks: PRIDE_AND_PREJUDICE.map(([number, title, duration]) => {
      const file = `prideandprejudice_${number}_austen`;
      return librivoxTrack(
        'pride_and_prejudice_librivox',
        file,
        title,
        duration,
      );
    }),
  },
  {
    key: 'lyrics',
    name: 'Lyrics',
    albumTitle: 'Mary of Argyle',
    artist: "Colin O'More",
    artwork: [
      jpeg(
        MARY_OF_ARGYLE.item,
        `${MARY_OF_ARGYLE.item}_itemimage.jpg`,
        '1680x1680',
      ),
      jpeg(MARY_OF_ARGYLE.item, `${MARY_OF_ARGYLE.item}_thumb.jpg`, '192x192'),
    ],
    transcriptLabel: 'Lyrics (AI)',
    tracks: [
      {
        id: 'mary-of-argyle',
        title: 'Mary of Argyle',
        duration: 185,
        sources: [
          {
            url: downloadUrl(MARY_OF_ARGYLE.item, `${MARY_OF_ARGYLE.base}.mp3`),
            mimetype: 'audio/mpeg',
          },
        ],
        waveformUrl: downloadUrl(
          MARY_OF_ARGYLE.item,
          `${MARY_OF_ARGYLE.base}.png`,
        ),
        transcriptUrl: corsUrl(
          MARY_OF_ARGYLE.item,
          `${MARY_OF_ARGYLE.base}.asr.vtt`,
        ),
      },
    ],
  },
  {
    key: 'film',
    name: 'Film',
    albumTitle: 'A Case of Spring Fever',
    artist: 'Handy (Jam) Organization',
    mediaType: 'video',
    thumbnailsFrom: 'CaseofSp1940',
    tracks: [
      {
        id: 'CaseofSp1940',
        title: 'A Case of Spring Fever',
        duration: 497,
        sources: videoSources('CaseofSp1940', 'CaseofSp1940'),
        posterUrl: downloadUrl(
          'CaseofSp1940',
          'CaseofSp1940.thumbs/CaseofSp1940_000030.jpg',
        ),
        artwork: [
          jpeg(
            'CaseofSp1940',
            'CaseofSp1940.thumbs/CaseofSp1940_000030.jpg',
            '160x110',
          ),
        ],
        captions: aiCaptions('CaseofSp1940', 'CaseofSp1940.asr.vtt'),
        transcriptUrl: corsUrl('CaseofSp1940', 'CaseofSp1940.asr.vtt'),
      },
    ],
  },
  {
    key: 'videos',
    name: 'Video playlist',
    albumTitle: 'Hitchcock Trailers',
    artist: 'Alfred Hitchcock',
    mediaType: 'video',
    thumbnailsFrom: 'HitchcockTrailers',
    tracks: HITCHCOCK_TRAILERS.map(([base, title, duration]) => ({
      id: base,
      title,
      duration,
      sources: videoSources('HitchcockTrailers', base),
      posterUrl: downloadUrl(
        'HitchcockTrailers',
        `HitchcockTrailers.thumbs/${base}_000001.jpg`,
      ),
      artwork: [
        jpeg(
          'HitchcockTrailers',
          `HitchcockTrailers.thumbs/${base}_000001.jpg`,
          '160x110',
        ),
      ],
      captions: aiCaptions('HitchcockTrailers', `${base}.asr.srt`),
    })),
  },
  {
    key: 'languages',
    name: 'Captions in nine languages',
    albumTitle: 'Sintel',
    artist: 'Blender Foundation',
    mediaType: 'video',
    thumbnailsFrom: 'sintel_202409',
    tracks: [
      {
        id: 'Sintel/Sintel',
        title: 'Sintel',
        duration: 888,
        sources: [
          {
            url: downloadUrl('sintel_202409', 'Sintel/Sintel.ia.mp4'),
            mimetype: 'video/mp4',
            width: 1024,
            height: 436,
          },
        ],
        posterUrl: downloadUrl(
          'sintel_202409',
          'sintel_202409.thumbs/Sintel/Sintel_000245.jpg',
        ),
        artwork: [
          jpeg('sintel_202409', 'Sintel/poster.jpg', '1143x486'),
          jpeg(
            'sintel_202409',
            'sintel_202409.thumbs/Sintel/Sintel_000245.jpg',
            '720x306',
          ),
        ],
        captions: SINTEL_CAPTIONS.map(([lang, label]) => ({
          url: corsUrl('sintel_202409', `Sintel/Sintel.${lang}.srt`),
          label,
          lang,
        })),
      },
    ],
  },
  {
    key: 'offline-video',
    name: 'Offline video',
    albumTitle: 'Bundled clips',
    artist: 'Internet Archive',
    artwork: ARCHIVE_LOGO,
    mediaType: 'video',
    tracks: [
      ...['one', 'two'].map(id => ({
        id,
        title: `Test card ${id}`,
        duration: 3,
        sources: [{ url: testCard, mimetype: 'video/webm' }],
      })),
      {
        id: 'broken',
        title: 'A broken file',
        sources: [
          { url: 'data:video/webm;base64,AAAA', mimetype: 'video/webm' },
        ],
      },
    ],
  },
  {
    key: 'offline-end',
    name: 'Offline end screen',
    albumTitle: 'Bundled clips',
    artist: 'Internet Archive',
    artwork: ARCHIVE_LOGO,
    mediaType: 'video',
    tracks: ['one', 'two'].map(id => ({
      id,
      title: `Test card ${id}`,
      duration: 3,
      sources: [{ url: testCard, mimetype: 'video/webm' }],
    })),
  },
  {
    key: 'offline',
    name: 'Offline',
    albumTitle: 'Bundled clips',
    artist: 'Internet Archive',
    artwork: ARCHIVE_LOGO,
    tracks: [
      {
        id: 'arrow',
        title: 'Arrow',
        sources: [
          { url: arrowMp3, mimetype: 'audio/mpeg' },
          { url: arrowOgg, mimetype: 'audio/ogg' },
        ],
        waveformUrl: generatedWaveform,
      },
      {
        id: 'spring',
        title: 'Spring',
        sources: [
          { url: springMp3, mimetype: 'audio/mpeg' },
          { url: springOgg, mimetype: 'audio/ogg' },
        ],
        waveformUrl: generatedWaveform,
      },
      {
        id: 'broken',
        title: 'A broken file',
        sources: [
          { url: 'data:audio/mpeg;base64,AAAA', mimetype: 'audio/mpeg' },
        ],
      },
    ],
  },
];

/** The item whose list the demo can also show in external mode */
export const EXTERNAL_ITEM = 'album';

/** That item's rows, under one for the whole album */
export const EXTERNAL_LIST: AvListTrack[] = [
  { id: 'full', title: '[Full Album]' },
  ...STORY_ITEMS.find(item => item.key === EXTERNAL_ITEM)!.tracks.map(
    ({ id, title, duration }) => ({ id, title, duration }),
  ),
];

/** The videos the demo's end screen offers, with titles from their metadata */
export const RELATED_VIDEOS: [identifier: string, title: string][] = [
  ['DuckandC1951', 'Duck and Cover'],
  ['Doctorin1946', 'Doctor in Industry (Part I)'],
  ['Sleepfor1950', 'Sleep for Health'],
  ['HealthYo1953', 'Health: Your Posture'],
  ['JoanAvoi1947', 'Joan Avoids a Cold'],
  ['EatforHe1954', 'Eat for Health'],
  ['SpotNews1937', 'Spot News'],
  ['FromtheG1954', 'From the Ground Up'],
  ['HowtoGoP1954', 'How to Go Places'],
];

/**
 * What `?item=`, `track=` and `start=` in the address ask for. With no item it
 * is the bundled clips, so nothing is downloaded until an item is picked.
 */
function readStart() {
  const params = new URLSearchParams(location.search);
  const item =
    STORY_ITEMS.find(each => each.key === params.get('item')) ??
    STORY_ITEMS.find(each => each.key === 'offline')!;
  return {
    item,
    trackId: params.get('track') ?? undefined,
    seconds: Number(params.get('start')) || 0,
  };
}

export const STORY_START = readStart();

/** This page's address, pointing at a track */
export function storyLink(item: string, track: string): string {
  const url = new URL(location.href);
  url.searchParams.set('item', item);
  url.searchParams.set('track', track);
  url.searchParams.delete('start');
  return url.href;
}
