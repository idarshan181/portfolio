import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { profile } from '@/resources/profile';
import { shareSize } from './share-image';

// next/og cannot read CSS variables. These are the dark tokens from globals.css.
const colors = { background: '#07080d', foreground: '#eef0f5', muted: '#a3a9b8', faint: '#7a8296', primary: '#ff4d1a' };

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
// Repeatable scatter in 0..1, so the image is the same on every render.
const scatter = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5) % 1;

// Literal paths, so the build can trace the files into the deployment.
const loadFonts = async () => [
  { name: 'Geist', weight: 400 as const, data: await readFile(join(process.cwd(), 'src/assets/fonts/Geist-400.ttf')) },
  { name: 'Geist', weight: 500 as const, data: await readFile(join(process.cwd(), 'src/assets/fonts/Geist-500.ttf')) },
];

/** The home page pipeline drawing next to a title: loose sheets, the gate, sheets in order. */
export async function renderShareImage(title: string) {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: colors.background, color: colors.foreground, fontFamily: 'Geist' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 720, padding: '64px 0 64px 64px' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 32, fontWeight: 500 }}>{profile.name}</div>
            <div style={{ marginTop: 8, fontSize: 28, color: colors.muted }}>{profile.role}</div>
          </div>
          <div style={{ fontSize: 72, fontWeight: 500, lineHeight: 1.08, letterSpacing: '-0.03em' }}>{title}</div>
        </div>
        <svg width="480" height="630" viewBox="0 0 480 630">
          {range(45).map((i) => {
            const x = 24 + (i % 5) * 36 + scatter(i + 1) * 20;
            const y = 40 + Math.floor(i / 5) * 56 + scatter(i + 51) * 32;
            return <rect key={i} x={x} y={y} width="15" height="21" transform={`rotate(${scatter(i + 101) * 180} ${x + 7.5} ${y + 10.5})`} fill={colors.faint} opacity="0.6" />;
          })}
          <rect x="244" y="40" width="3" height="550" fill={colors.primary} />
          {range(11).flatMap(row => range(6).map(col => (
            <rect key={`${row}-${col}`} x={284 + col * 32} y={62 + row * 48} width="15" height="21" fill={colors.foreground} opacity="0.85" />
          )))}
        </svg>
      </div>
    ),
    { ...shareSize, fonts: await loadFonts() },
  );
}
