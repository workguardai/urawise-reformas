import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

// Share images (1200 × 630) in the brand style: cobalt gradient, white wordmark, big expanded uppercase headline.

export const ogSize = { width: 1200, height: 630 }

export async function brandImage({ headline, line }: { headline: string; line: string }) {
  const font = await readFile(join(process.cwd(), 'assets/archivo-expanded-800-latin.woff'))
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, color: '#ffffff', background: 'linear-gradient(180deg, #5363CF 0%, #4655BE 35%, #2B3990 100%)', fontFamily: 'Archivo' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 30, letterSpacing: 1 }}>
        <span>URAWISE <span style={{ color: '#DCE4FF', marginLeft: 12 }}>REFORMAS</span></span>
        <span style={{ display: 'flex', width: 64, height: 64, borderRadius: 32, border: '2px solid rgba(255,255,255,.6)' }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', textAlign: 'right' }}>
        <div style={{ fontSize: 92, lineHeight: 0.92, textTransform: 'uppercase', maxWidth: 1050 }}>{headline}</div>
        <div style={{ display: 'flex', marginTop: 34, padding: '14px 28px', borderRadius: 999, background: '#ffffff', color: '#2B3990', fontSize: 26, textTransform: 'uppercase' }}>{line}</div>
      </div>
    </div>,
    { ...ogSize, fonts: [{ name: 'Archivo', data: font, weight: 800, style: 'normal' }] },
  )
}
