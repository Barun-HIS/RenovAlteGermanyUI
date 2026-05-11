import { type ReactNode } from 'react';
import { Footer } from '../../organisms/Footer/Footer';
import type { DocumentMetadata } from '../../../types';

interface DocumentTemplateProps {
  metadata: DocumentMetadata;
  children: ReactNode;
}

export function DocumentTemplate({ metadata, children }: DocumentTemplateProps) {
  return (
    /* Outer page area — 5 cm margin on every side on large screens */
    <div className="px-5 sm:px-10 lg:px-[5cm] py-6 sm:py-10 lg:py-[5cm]">
      {/* Floating document card — capped at readable width */}
      <div
        className="max-w-[860px] mx-auto doc-card bg-white rounded-2xl overflow-hidden"
        style={{
          boxShadow:
            '0 32px 80px -12px rgba(0,0,0,0.55), 0 0 0 1px rgba(0,0,0,0.06)',
        }}
      >

        {/* ── Hero / Cover ─────────────────────────────────────── */}
        <div
          className="doc-hero relative overflow-hidden px-8 sm:px-14 py-14"
          style={{
            background:
              'linear-gradient(135deg, #1c0d35 0%, #13082a 55%, #0f0d1e 100%)',
          }}
        >
          {/* Decorative blobs */}
          <div
            className="pointer-events-none absolute -top-16 -right-16 w-72 h-72 rounded-full opacity-25"
            style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-10 left-1/3 w-56 h-56 rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #4f46e5, transparent 70%)' }}
          />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 mb-7">
              <span
                className="px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.15em] uppercase border"
                style={{
                  background: 'rgba(124,58,237,0.18)',
                  borderColor: 'rgba(124,58,237,0.35)',
                  color: '#c4b5fd',
                }}
              >
                Assessment Report
              </span>
            </div>

            <h1
              className="text-[2rem] font-bold text-white mb-3 leading-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              {metadata.title}
            </h1>

            {metadata.subtitle && (
              <p className="text-sm leading-relaxed max-w-xl" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {metadata.subtitle}
              </p>
            )}

            {/* Metadata chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-9">
              {([
                { label: 'Date', value: metadata.date },
                { label: 'Reference', value: metadata.referenceNumber },
                { label: 'Prepared for', value: metadata.preparedFor },
                { label: 'Prepared by', value: metadata.preparedBy },
              ] as const)
                .filter((m) => m.value)
                .map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl px-4 py-3"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div
                      className="text-[9px] font-bold tracking-[0.14em] uppercase mb-1"
                      style={{ color: '#a78bfa' }}
                    >
                      {m.label}
                    </div>
                    <div className="text-white text-xs font-semibold leading-snug">
                      {m.value}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* ── Document body ─────────────────────────────────────── */}
        <div className="px-8 sm:px-14 py-10 orphans-2 widows-2">
          {children}
        </div>

        {/* ── Footer ────────────────────────────────────────────── */}
        <Footer metadata={metadata} />

      </div>
    </div>
  );
}
