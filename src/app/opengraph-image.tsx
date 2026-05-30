import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Langkah Maju Konsultan — Konsultan HR & Pengembangan SDM Surabaya';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#1E3A6F',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
        }}
      >
        <div
          style={{
            width: '48px',
            height: '4px',
            background: '#E8A917',
            marginBottom: '32px',
          }}
        />
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1.1,
            marginBottom: '24px',
            maxWidth: '800px',
          }}
        >
          Langkah Maju Konsultan
        </div>
        <div
          style={{
            fontSize: 28,
            color: '#CBD5E1',
            marginBottom: '48px',
            maxWidth: '700px',
          }}
        >
          Konsultan HR & Pengembangan SDM Surabaya
        </div>
        <div
          style={{
            fontSize: 22,
            color: '#E8A917',
            fontWeight: 600,
          }}
        >
          SDM yang Kuat, Bisnis yang Tumbuh.
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: '48px',
            right: '80px',
            fontSize: 20,
            color: '#94A3B8',
          }}
        >
          langkahmajukonsultan.id
        </div>
      </div>
    ),
    { ...size }
  );
}
