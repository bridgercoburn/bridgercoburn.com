// The picture LinkedIn and others show when a post is shared: 1200 x 630, with the post's own title.
// Made during the build from src/assets/photos/portrait.jpg, so there is nothing to draw by hand.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { day, longDate, type Post } from './posts';
import site from '../site';

const root = process.cwd();
const font = (weight: number) => readFile(join(root, `node_modules/@fontsource/montserrat/files/montserrat-latin-${weight}-normal.woff`));

const box = (style: object, children?: unknown) => ({ type: 'div', props: { style: { display: 'flex', boxSizing: 'border-box', flexShrink: 0, ...style }, children } });

export async function shareCard(post: Post): Promise<Buffer> {
  const [light, bold, portrait] = await Promise.all([
    font(300),
    font(700),
    sharp(join(root, 'src/assets/photos/portrait.jpg')).extract({ left: 440, top: 0, width: 1143, height: 2000 }).resize(720, 1260).jpeg({ quality: 90 }).toBuffer(),
  ]);
  const { title, topic } = post.data;
  const size = title.length > 60 ? 52 : title.length > 36 ? 64 : 78;
  const card = box({ width: 1200, height: 630, background: '#242935', color: '#f3f3f3', fontFamily: 'Montserrat' }, [
    box({ width: 840, padding: '64px 48px 60px 72px', flexDirection: 'column', justifyContent: 'space-between' }, [
      box({ fontSize: 28, fontWeight: 700, color: '#bebec3' }, topic ?? longDate(new Date(day(post)))),
      box({ fontSize: size, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5 }, title),
      box({ fontSize: 28, fontWeight: 300 }, `${site.name}  |  ${new URL(site.url).host}`),
    ]),
    { type: 'img', props: { src: `data:image/jpeg;base64,${portrait.toString('base64')}`, width: 360, height: 630, style: { flexShrink: 0 } } },
  ]);
  const svg = await satori(card as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Montserrat', data: light, weight: 300 },
      { name: 'Montserrat', data: bold, weight: 700 },
    ],
  });
  return sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toBuffer();
}
