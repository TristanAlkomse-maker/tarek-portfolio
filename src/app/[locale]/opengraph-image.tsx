import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { profile } from '@/config/profile';
import { routing } from '@/i18n/routing';

export const alt = 'Tarek Mukhtar, Full-Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Fonts are read from local files (no network access at build or runtime).
const font = (file: string) => readFile(path.join(process.cwd(), 'assets/og', file));

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isAr = locale === 'ar';
  const [manrope, messiri] = await Promise.all([font('manrope-latin-700-normal.woff'), font('el-messiri-arabic-600-normal.woff')]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#101010',
          color: '#F4F1EA',
          padding: '72px 80px',
          fontFamily: 'Manrope',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <svg width="76" height="76" viewBox="0 0 40 40" fill="none">
            <rect x="0.75" y="0.75" width="38.5" height="38.5" stroke="#C6AE82" strokeWidth="1" />
            <path d="M8 11H17M17 11V30M17 11L24.5 22L32 11V30" stroke="#F4F1EA" strokeWidth="1.6" strokeLinecap="square" />
          </svg>
          <div style={{ display: 'flex', fontSize: 20, letterSpacing: 6, color: '#92908B' }}>TRIPOLI, LIBYA</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 128, lineHeight: 0.9, letterSpacing: -5, color: '#FFFFFF' }}>TAREK</div>
          <div style={{ display: 'flex', fontSize: 128, lineHeight: 0.9, letterSpacing: -5, color: '#FFFFFF' }}>MUKHTAR</div>
          <div style={{ display: 'flex', width: 680, height: 2, background: '#C6AE82', marginTop: 36 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', width: 680, marginTop: 24, alignItems: 'center' }}>
            <div style={{ display: 'flex', fontSize: 22, letterSpacing: 7, color: '#F4F1EA' }}>FULL-STACK DEVELOPER</div>
            <div style={{ display: 'flex', flexDirection: 'row-reverse', gap: 7, fontSize: 30, fontFamily: 'El Messiri', color: '#92908B' }}>
              {profile.name.ar.split(' ').map((w) => (
                <div key={w} style={{ display: 'flex' }}>{w}</div>
              ))}
            </div>
          </div>
        </div>
        {isAr ? (
          // Satori has no bidi support: lay Arabic words out right-to-left explicitly.
          <div style={{ display: 'flex', flexDirection: 'row-reverse', justifyContent: 'flex-start', gap: 7, fontSize: 30, color: '#92908B', fontFamily: 'El Messiri' }}>
            {'أهندس تجارب رقمية، وأبني حلولاً تصنع الفرق'.split(' ').map((w, i) => (
              <div key={i} style={{ display: 'flex' }}>{w}</div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', fontSize: 26, color: '#92908B' }}>Engineering digital experiences. Building solutions that matter.</div>
        )}
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Manrope', data: manrope, weight: 700, style: 'normal' },
        { name: 'El Messiri', data: messiri, weight: 600, style: 'normal' },
      ],
    },
  );
}
