import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Webin10 — Smart Business OS for Indian Gyms, Coaching, Salons, Pharmacies & Retail';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          color: '#FFFFFF',
          background:
            'linear-gradient(120deg, rgb(78, 43, 224) 0%, rgb(59, 91, 255) 55%, rgb(16, 173, 224) 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: '#FFFFFF',
              color: '#3B5BFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              fontWeight: 900,
            }}
          >
            W
          </div>
          <div style={{ fontSize: '30px', fontWeight: 800, letterSpacing: '-0.5px' }}>
            Webin10 Business OS
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '58px', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-1.5px' }}>
            Run Your Indian Business On 100% Autopilot
          </div>
          <div style={{ fontSize: '26px', color: '#E0F2FE', fontWeight: 600 }}>
            WhatsApp Fee Alerts • 100% GST Billing • QR Attendance • Udhar Khata
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {['Gyms & Fitness', 'Coaching & Tuition', 'Salons', 'Pharmacies', 'Retail & Kirana'].map(
            (label) => (
              <div
                key={label}
                style={{
                  background: 'rgba(255,255,255,0.18)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '999px',
                  padding: '10px 22px',
                  fontSize: '20px',
                  fontWeight: 700,
                }}
              >
                {label}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    { ...size },
  );
}
