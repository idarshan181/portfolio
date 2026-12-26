import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { shareSize } from './share-image';

// next/og cannot read CSS variables. This is --color-ink from globals.css.
const INK = '#17181c';

/** Each word stands alone, because the font pulls some words together across a space. */
const words = (text: string) => text.split(' ').map((word, i) => <span key={i}>{word}</span>);

/** The rack and the portrait, with a title on the left and a smaller line above it. */
export async function renderShareImage(title: string, above?: string) {
  // Literal paths, so the build can trace the files into the deployment.
  const [font, picture] = await Promise.all([
    readFile(join(process.cwd(), 'src/assets/fonts/Mona-Sans-ExtraBold.ttf')),
    readFile(join(process.cwd(), 'src/assets/share.jpg')),
  ]);
  const png = new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', color: INK, fontFamily: 'Mona Sans' }}>
        <img src={`data:image/jpeg;base64,${Buffer.from(picture).toString('base64')}`} alt="" width={shareSize.width} height={shareSize.height} style={{ position: 'absolute' }} />
        <div style={{ display: 'flex', flexDirection: 'column', width: 640, padding: '52px 0 0 52px' }}>
          {above && <div style={{ display: 'flex', columnGap: 8, marginBottom: 20, fontSize: 25 }}>{words(above)}</div>}
          {title.split('\n').map(line => <div key={line} style={{ display: 'flex', flexWrap: 'wrap', columnGap: above ? 13 : 16, fontSize: above ? 56 : 55, lineHeight: 1.04, letterSpacing: '-0.025em' }}>{words(line)}</div>)}
        </div>
      </div>
    ),
    { ...shareSize, fonts: [{ name: 'Mona Sans', weight: 800, data: font }] },
  );
  // As PNG the picture is several times larger, and WhatsApp shows no preview for a file that large.
  const jpeg = await sharp(await png.arrayBuffer()).jpeg({ quality: 86 }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400' } });
}
