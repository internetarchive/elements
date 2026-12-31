/** Tracks built from the bundled clips, shared by the player's tests. */
import arrowMp3 from '@src/elements/ia-audio-element/assets/arrow.mp3';
import springMp3 from '@src/elements/ia-audio-element/assets/spring.mp3';
import type { AVTrack } from './models';

export const BROKEN_URL = 'data:audio/mpeg;base64,AAAA';

export const track = (
  id: string,
  urls: string[] = [arrowMp3],
  extra: Partial<AVTrack> = {},
): AVTrack => ({
  id,
  title: `Track ${id}`,
  duration: 90,
  sources: urls.map(url => ({ url, mimetype: 'audio/mpeg' })),
  ...extra,
});

export const tracks = (): AVTrack[] => [
  track('one', [arrowMp3]),
  track('two', [springMp3]),
  track('three', [arrowMp3]),
];

export { arrowMp3, springMp3 };
