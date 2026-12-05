import React from 'react';
import type { Deposit } from '../../types/minyakku';
import { liters, rp } from '../../lib/format';

export default function ImpactPage({ deposits }: { deposits: Deposit[] }) {
  const completed = deposits.filter((d) => d.status === 'selesai');
  const totalLiters = completed.reduce(
    (sum, d) => sum + (d.actualLiters ?? d.estimatedLiters),
    0
  );
  const totalValue = completed.reduce((sum, d) => sum + d.totalValue, 0);

  const byType = (['Rumah Tangga', 'Warung/UMKM Kuliner', 'Restoran'] as const).map(
    (type) => {
      const items = completed.filter((d) => d.donorType === type);
      const vol = items.reduce(
        (sum, d) => sum + (d.actualLiters ?? d.estimatedLiters),
        0
      );
      return { type, count: items.length, vol };
    }
  );

  return (
    <div className="px-5 pt-6" data-testid="impact-page">
      <p className="mk-eyebrow">Laporan Dampak Bersama</p>
      <h1 className="mt-1.5 font-display text-3xl text-mk-ink">
        Jejak Kolektif Sirkular
      </h1>
      <p className="mt-1.5 text-xs leading-relaxed text-mk-muted">
        Volume jelantah yang telah diverifikasi dan ditimbang langsung oleh tim operasional.
      </p>

      <div className="mt-5 space-y-3">
        <div className="rounded-2xl bg-mk-forest p-5 text-mk-cream">
          <p className="text-xs font-semibold text-mk-cream/75">Total Jelantah Terkumpul</p>
          <p className="mt-1.5 font-display text-3xl tabular-nums">{liters(totalLiters)}</p>
          <p className="mt-1 text-xs text-mk-gold tabular-nums">
            {completed.length} setoran selesai terverifikasi
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="mk-card p-4">
            <p className="text-[11px] font-semibold text-mk-muted">Manfaat Penyetor</p>
            <p className="mt-1 font-display text-xl text-mk-ink tabular-nums">
              {rp(totalValue)}
            </p>
          </div>
          <div className="mk-card p-4">
            <p className="text-[11px] font-semibold text-mk-muted">Air Terlindungi</p>
            <p className="mt-1 font-display text-xl text-mk-ink tabular-nums">
              {Math.round(totalLiters * 1000).toLocaleString('id-ID')} L
            </p>
          </div>
        </div>
      </div>

      <div className="mk-card mt-5 p-5">
        <h2 className="font-display text-xl text-mk-ink">Kontribusi Kategori</h2>
        <div className="mt-4 space-y-4">
          {byType.map((row) => {
            const pct = totalLiters > 0 ? Math.round((row.vol / totalLiters) * 100) : 0;
            return (
              <div key={row.type}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-mk-deep">{row.type}</span>
                  <span className="font-mono text-[11px] text-mk-muted tabular-nums">
                    {liters(row.vol)} ({pct}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-mk-sage">
                  <div
                    className="h-full rounded-full bg-mk-forest"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
