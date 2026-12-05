import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { Deposit } from '../../types/minyakku';
import { dateFromYmd, liters, rp } from '../../lib/format';
import { StatusTag } from '../../components/Brand';

export default function UserDashboardPage({ deposits }: { deposits: Deposit[] }) {
  const { user, logout } = useAuth();

  if (!user || user.role !== 'user') {
    return <Navigate to="/masuk" replace />;
  }

  const myDeposits = deposits.filter(
    (d) =>
      d.userEmail.toLowerCase() === user.email.toLowerCase() ||
      d.donorName.toLowerCase() === user.name.toLowerCase()
  );
  const completed = myDeposits.filter((d) => d.status === 'selesai');
  const totalLiters = completed.reduce(
    (sum, d) => sum + (d.actualLiters ?? d.estimatedLiters),
    0
  );
  const totalValue = completed.reduce((sum, d) => sum + d.totalValue, 0);

  return (
    <div className="px-5 pt-6" data-testid="user-dashboard">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="mk-eyebrow">{user.donorType || 'Penyetor'}</p>
          <h1 className="mt-1 font-display text-2xl text-mk-ink">{user.name}</h1>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-mk-line bg-mk-paper px-3 text-xs font-bold text-mk-danger"
        >
          <LogOut className="h-3.5 w-3.5" />
          Keluar
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="mk-card p-4">
          <p className="text-[11px] font-semibold text-mk-muted">Total Terkumpul</p>
          <p className="mt-1 font-display text-xl text-mk-ink tabular-nums">
            {liters(totalLiters)}
          </p>
        </div>
        <div className="mk-card p-4">
          <p className="text-[11px] font-semibold text-mk-muted">Manfaat Diterima</p>
          <p className="mt-1 font-display text-xl text-mk-forest tabular-nums">
            {rp(totalValue)}
          </p>
        </div>
      </div>

      <Link
        to="/setor"
        className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-mk-forest text-xs font-bold text-mk-cream"
      >
        Ajukan Jemput Baru
        <ArrowRight className="h-4 w-4" />
      </Link>

      <div className="mt-6 space-y-3">
        <h2 className="text-xs font-bold tracking-wider text-mk-deep">
          Riwayat Setoran Saya
        </h2>
        {myDeposits.length === 0 ? (
          <div className="mk-card p-5 text-center text-xs text-mk-muted">
            Belum ada pengajuan setoran pada akun ini.
          </div>
        ) : (
          myDeposits.map((d) => (
            <Link
              key={d.id}
              to={`/lacak?kode=${d.code}`}
              className="mk-card block p-4 transition-colors hover:bg-mk-sage2/40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-mk-moss">{d.code}</span>
                <StatusTag status={d.status} />
              </div>
              <p className="mt-2 text-xs text-mk-deep">
                {d.scheduleVerified
                  ? `${dateFromYmd(d.verifiedDate)} · ${d.verifiedSlot}`
                  : `${dateFromYmd(d.preferredDate)} · Menunggu verifikasi`}
              </p>
              <div className="mt-2 flex items-center justify-between border-t border-mk-line pt-2 font-mono text-xs tabular-nums">
                <span className="text-mk-muted">
                  Est. {liters(d.estimatedLiters)} · Akt. {liters(d.actualLiters)}
                </span>
                <strong className="text-mk-forest">
                  {d.status === 'selesai' ? rp(d.totalValue) : '—'}
                </strong>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
