import { ImageResponse } from 'next/og';
import { brand } from '@/content/brand';
import { HELM } from '@/components/Logo';

export const alt = `${brand.name}: technology team on demand for Canadian businesses`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0a1024', color: '#fff', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="72" height="72" viewBox="0 0 40 40">
            <rect width="40" height="40" rx="9" fill="#1f4e8c" />
            <g transform="translate(20 20) scale(.84) translate(-20 -20)" fill="none" stroke="#fff" strokeLinecap="round">
              <path d={HELM.spokes} strokeWidth={2.9} />
              <path d={HELM.rim} strokeWidth={4} />
              <circle cx="20" cy="20" r="2.73" strokeWidth={2.34} />
            </g>
          </svg>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>{brand.name}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 62, fontWeight: 600, lineHeight: 1.12 }}>IT, software and cloud services for Canadian businesses</div>
          
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#9fb4d6' }}>Monthly plans · Fixed-price projects · Hourly · Prices in CAD</div>
      </div>
    ),
    size,
  );
}
