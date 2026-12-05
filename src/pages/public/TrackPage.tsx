import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import type { Deposit } from '../../types/minyakku';
import { dateFromYmd, liters, rp, stamp } from '../../lib/format';
import { StatusTag } from '../../components/Brand';

export default function TrackPage({ deposits }: { deposits: Deposit[] }) {
  const [params] = useSearchParams();
  const initialQuery = params.get('kode') || deposits[0]?.code || '';
  const [query, setQuery] = useState(initialQuery);

  const match = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return deposits[0] || null;
    return (
      deposits.find(
        (d) =>
          d.code.toLowerCase().includes(clean) ||
          d.donorName.toLowerCase().includes(clean)
      ) || null
    );
  }, [deposits, query]);

  return (
    <div className="px-5 pt-6" data-testid="track-page">
      <p className="mk-eyebrow">Pelacakan Setoran</p>
      <h1 className="mt-1.5 font-display text-3xl text-mk-ink">Lacak Status</h1>

      <div className="relative mt-4">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mk-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari kode setoran atau nama..."
          className="mk-input pl-10"
        />
      </div>

      <div className="mk-scroll mt-3 flex gap-2 overflow-x-auto pb-1">
        {deposits.slice(0, 5).map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setQuery(d.code)}
            className={`min-h-[36px] shrink-0 rounded-lg border px-3 font-mono text-xs font-semibold ${
              match?.id === d.id
                ? 'border-mk-forest bg-mk-forest text-mk-cream'
                : 'border-mk-line bg-mk-paper text-mk-deep'
            }`}
          >
            {d.code}
          </button>
        ))}
      </div>

      {match ? (
        <div className="mk-card mt-5 p-5">
          <div className="flex items-start justify-between gap-2 border-b border-mk-line pb-4">
            <div>
              <p className="font-mono text-xs font-bold text-mk-moss">{match.code}</p>
              <h2 className="mt-1 font-display text-xl text-mk-ink">{match.donorName}</h2>
              <p className="mt-0.5 text-xs text-mk-muted">
                {match.donorType} · {match.area}
              </p>
            </div>
            <StatusTag status={match.status} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-mk-muted">Estimasi / Aktual</span>
              <p className="mt-0.5 font-mono font-bold text-mk-ink tabular-nums">
                {liters(match.estimatedLiters)} /{' '}
                {match.actualLiters != null ? liters(match.actualLiters) : '—'}
              </p>
            </div>
            <div>
              <span className="text-mk-muted">Nilai Manfaat</span>
              <p className="mt-0.5 font-mono font-bold text-mk-forest tabular-nums">
                {match.status === 'selesai' ? rp(match.totalValue) : 'Menunggu timbang'}
              </p>
            </div>
            <div className="col-span-2">
              <span className="text-mk-muted">Jadwal Terverifikasi</span>
              <p className="mt-0.5 font-semibold text-mk-deep">
                {match.scheduleVerified
                  ? `${dateFromYmd(match.verifiedDate)} (${match.verifiedSlot}) · ${
                      match.courierName
                    }`
                  : 'Menunggu verifikasi staf internal'}
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-mk-line pt-4">
            <h3 className="text-[11px] font-bold tracking-wider text-mk-deep">
              Riwayat Status
            </h3>
            <div className="mt-3 space-y-3">
              {match.timeline.map((ev) => (
                <div key={ev.id} className="border-b border-mk-line/70 pb-2.5 last:border-b-0">
                  <p className="text-xs font-bold text-mk-deep">{ev.action}</p>
                  {ev.note && <p className="mt-0.5 text-[11px] text-mk-muted">{ev.note}</p>}
                  <p className="mt-1 font-mono text-[10px] text-mk-muted tabular-nums">
                    {stamp(ev.timestamp)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mk-card mt-5 p-6 text-center text-xs text-mk-muted">
          Kode setoran tidak ditemukan.
        </div>
      )}
    </div>
  );
}
