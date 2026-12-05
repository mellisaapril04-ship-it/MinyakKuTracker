import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Home,
  LogOut,
  RotateCcw,
  Search,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { BrandMark, StatusTag } from '../../components/Brand';
import PhoneFrameShell from '../../components/PhoneFrameShell';
import StaffManageModal from './StaffManageModal';
import type { Deposit, DepositStatus } from '../../types/minyakku';
import {
  COURIERS,
  dateFromYmd,
  liters,
  PRICE_PER_LITER,
  rp,
  STATUS_META,
} from '../../lib/format';
import type {
  UpdateDepositStatusInput,
  VerifyScheduleInput,
} from '../../data/store';

type StaffTab = 'setoran' | 'verifikasi' | 'ringkasan';

interface StaffDashboardPageProps {
  deposits: Deposit[];
  onVerifySchedule: (id: string, input: VerifyScheduleInput) => void;
  onUpdateStatus: (id: string, input: UpdateDepositStatusInput) => void;
  onResetDemo: () => void;
}

export default function StaffDashboardPage({
  deposits,
  onVerifySchedule,
  onUpdateStatus,
  onResetDemo,
}: StaffDashboardPageProps) {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<StaffTab>('setoran');
  const [statusFilter, setStatusFilter] = useState<DepositStatus | 'all'>('all');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [bannerMsg, setBannerMsg] = useState('');

  const actorLabel = `Staf Operasional (${user?.email || 'admin@minyakku.demo'})`;

  const metrics = useMemo(() => {
    const completed = deposits.filter((d) => d.status === 'selesai');
    const totalCollectedLiters = completed.reduce(
      (sum, d) => sum + (d.actualLiters ?? d.estimatedLiters),
      0
    );
    const totalPayout = completed.reduce((sum, d) => sum + d.totalValue, 0);

    const pendingVerification = deposits.filter(
      (d) =>
        d.status === 'diajukan' ||
        (!d.scheduleVerified && d.status !== 'dibatalkan' && d.status !== 'selesai')
    );

    const inProgress = deposits.filter(
      (d) => d.status === 'dijadwalkan' || d.status === 'dijemput'
    );

    const counts: Record<DepositStatus, number> = {
      diajukan: 0,
      dijadwalkan: 0,
      dijemput: 0,
      selesai: 0,
      dibatalkan: 0,
    };
    deposits.forEach((d) => {
      counts[d.status] += 1;
    });

    return {
      totalCollectedLiters,
      totalPayout,
      completedCount: completed.length,
      pendingVerification,
      inProgress,
      counts,
    };
  }, [deposits]);

  const filteredDeposits = useMemo(() => {
    const q = search.trim().toLowerCase();
    return deposits.filter((d) => {
      if (statusFilter !== 'all' && d.status !== statusFilter) return false;
      if (!q) return true;
      return (
        d.code.toLowerCase().includes(q) ||
        d.donorName.toLowerCase().includes(q) ||
        d.area.toLowerCase().includes(q)
      );
    });
  }, [deposits, statusFilter, search]);

  const selectedDeposit = useMemo(
    () => deposits.find((d) => d.id === selectedId) || null,
    [deposits, selectedId]
  );

  const handleQuickVerify = (d: Deposit) => {
    onVerifySchedule(d.id, {
      verifiedDate: d.preferredDate,
      verifiedSlot: d.preferredSlot,
      courierName: COURIERS[0],
      note: 'Verifikasi cepat jadwal jemput oleh staf.',
      actor: actorLabel,
    });
    setBannerMsg(
      `Jadwal ${d.code} diverifikasi (${dateFromYmd(d.preferredDate)} · ${
        d.preferredSlot
      }).`
    );
  };

  const handleQuickStatus = (d: Deposit, next: DepositStatus) => {
    if (next === 'selesai') {
      setSelectedId(d.id);
      return;
    }
    onUpdateStatus(d.id, {
      status: next,
      actor: actorLabel,
    });
    setBannerMsg(`Status ${d.code} diubah ke ${STATUS_META[next].label}.`);
  };

  const donorCategoryBreakdown = useMemo(() => {
    const completed = deposits.filter((d) => d.status === 'selesai');
    return (['Rumah Tangga', 'Warung/UMKM Kuliner', 'Restoran'] as const).map(
      (cat) => {
        const rows = completed.filter((d) => d.donorType === cat);
        const vol = rows.reduce(
          (sum, d) => sum + (d.actualLiters ?? d.estimatedLiters),
          0
        );
        const val = rows.reduce((sum, d) => sum + d.totalValue, 0);
        return { cat, count: rows.length, vol, val };
      }
    );
  }, [deposits]);

  return (
    <PhoneFrameShell mode="staff">
      {/* Compact Staff Top Header (56px) */}
      <header className="flex h-[56px] shrink-0 items-center justify-between border-b border-white/10 bg-mk-forest px-4 text-mk-cream">
        <div className="flex items-center gap-2.5 min-w-0">
          <BrandMark size={28} light />
          <div className="min-w-0">
            <p className="truncate font-display text-base leading-none text-mk-cream">
              Portal Staf
            </p>
            <p className="truncate font-mono text-[10px] text-mk-gold">
              {user?.email || 'admin@minyakku.demo'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              onResetDemo();
              setBannerMsg('Data simulasi dikembalikan ke awal.');
            }}
            aria-label="Reset data simulasi"
            title="Reset Simulasi"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-mk-cream hover:bg-white/20"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={logout}
            data-testid="staff-logout-btn"
            aria-label="Keluar dari Portal Staf"
            title="Keluar Portal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-mk-gold hover:bg-white/20"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Scrollable Staff Workspace */}
      <div
        className="mk-scroll flex-1 overflow-y-auto px-4 pb-6 pt-4"
        data-testid="admin-dashboard"
      >
        {bannerMsg && (
          <div
            role="status"
            className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-mk-forest/25 bg-mk-sage px-3.5 py-2.5 text-xs font-bold text-mk-forest"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {bannerMsg}
            </span>
            <button
              type="button"
              onClick={() => setBannerMsg('')}
              className="text-[11px] underline"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Ringkasan Total Jelantah Terkumpul (Mobile 2-col KPI cards) */}
        <section aria-label="Ringkasan total jelantah terkumpul">
          <div
            data-testid="kpi-total-liters"
            className="rounded-2xl bg-mk-forest p-4 text-mk-cream"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold text-mk-cream/75">
                  Total Jelantah Terkumpul
                </p>
                <p className="mt-1 font-display text-3xl tabular-nums">
                  {liters(metrics.totalCollectedLiters)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-semibold text-mk-cream/75">
                  Nilai Disalurkan
                </p>
                <p
                  data-testid="kpi-total-value"
                  className="mt-1 font-mono text-base font-bold text-mk-gold tabular-nums"
                >
                  {rp(metrics.totalPayout)}
                </p>
              </div>
            </div>
            <p className="mt-2 border-t border-white/15 pt-2 text-[11px] text-mk-cream/80 tabular-nums">
              {metrics.completedCount} setoran selesai ditimbang · Acuan {rp(PRICE_PER_LITER)}/L
            </p>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div data-testid="kpi-pending-verify" className="mk-card p-3.5">
              <p className="text-[11px] font-semibold text-mk-muted">
                Perlu Verifikasi
              </p>
              <p className="mt-1 font-display text-2xl text-mk-ink tabular-nums">
                {metrics.pendingVerification.length}
              </p>
            </div>
            <div data-testid="kpi-active-pickup" className="mk-card p-3.5">
              <p className="text-[11px] font-semibold text-mk-muted">
                Dalam Jemput
              </p>
              <p className="mt-1 font-display text-2xl text-mk-ink tabular-nums">
                {metrics.inProgress.length}
              </p>
            </div>
          </div>
        </section>

        {/* Tab 1: Semua Setoran */}
        {activeTab === 'setoran' && (
          <section className="mt-5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mk-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari kode, nama penyetor, wilayah..."
                className="mk-input py-2.5 pl-10 text-xs"
              />
            </div>

            <div className="mk-scroll mt-3 flex gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`min-h-[36px] shrink-0 rounded-lg px-3 text-xs font-bold tabular-nums ${
                  statusFilter === 'all'
                    ? 'bg-mk-forest text-mk-cream'
                    : 'border border-mk-line bg-mk-paper text-mk-muted'
                }`}
              >
                Semua ({deposits.length})
              </button>
              {(Object.keys(STATUS_META) as DepositStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  data-testid={`admin-filter-${st}`}
                  className={`min-h-[36px] shrink-0 rounded-lg px-3 text-xs font-bold tabular-nums ${
                    statusFilter === st
                      ? 'bg-mk-forest text-mk-cream'
                      : 'border border-mk-line bg-mk-paper text-mk-muted'
                  }`}
                >
                  {STATUS_META[st].label} ({metrics.counts[st]})
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              {filteredDeposits.length === 0 ? (
                <div className="mk-card p-6 text-center text-xs text-mk-muted">
                  Tidak ada data setoran yang cocok.
                </div>
              ) : (
                filteredDeposits.map((d) => (
                  <div
                    key={d.id}
                    data-testid={`deposit-row-${d.code}`}
                    className="mk-card p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[11px] font-bold text-mk-moss">
                          {d.code}
                        </span>
                        <h2 className="mt-0.5 text-sm font-bold text-mk-ink">
                          {d.donorName}
                        </h2>
                        <p className="text-[11px] text-mk-muted">
                          {d.donorType} · {d.area}
                        </p>
                      </div>
                      <div data-testid={`deposit-status-${d.code}`}>
                        <StatusTag status={d.status} />
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl border border-mk-line bg-mk-cream p-2.5 text-[11px]">
                      <div>
                        <span className="text-mk-muted">Estimasi</span>
                        <p className="font-mono font-bold text-mk-ink tabular-nums">
                          {liters(d.estimatedLiters)}
                        </p>
                      </div>
                      <div>
                        <span className="text-mk-muted">Aktual</span>
                        <p
                          data-testid={`deposit-actual-${d.code}`}
                          className="font-mono font-bold text-mk-ink tabular-nums"
                        >
                          {liters(d.actualLiters)}
                        </p>
                      </div>
                      <div>
                        <span className="text-mk-muted">Nilai</span>
                        <p
                          data-testid={`deposit-value-${d.code}`}
                          className="font-mono font-bold text-mk-forest tabular-nums"
                        >
                          {d.status === 'selesai' ? rp(d.totalValue) : '—'}
                        </p>
                      </div>
                    </div>

                    <p className="mt-2.5 text-[11px] text-mk-muted">
                      {d.scheduleVerified ? (
                        <span className="font-semibold text-mk-forest">
                          Jadwal Terverifikasi: {dateFromYmd(d.verifiedDate)} ·{' '}
                          {d.verifiedSlot}
                        </span>
                      ) : (
                        <span className="font-semibold text-mk-golddark">
                          Menunggu verifikasi jadwal ({dateFromYmd(d.preferredDate)})
                        </span>
                      )}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2 border-t border-mk-line pt-3">
                      {d.status === 'diajukan' && (
                        <button
                          type="button"
                          onClick={() => handleQuickVerify(d)}
                          className="min-h-[40px] flex-1 rounded-lg bg-mk-forest px-3 text-xs font-bold text-mk-cream"
                        >
                          Verifikasi Jadwal
                        </button>
                      )}
                      {d.status === 'dijadwalkan' && (
                        <button
                          type="button"
                          onClick={() => handleQuickStatus(d, 'dijemput')}
                          className="min-h-[40px] flex-1 rounded-lg bg-mk-goldsoft px-3 text-xs font-bold text-mk-golddark"
                        >
                          Tandai Dijemput
                        </button>
                      )}
                      {d.status === 'dijemput' && (
                        <button
                          type="button"
                          onClick={() => handleQuickStatus(d, 'selesai')}
                          className="min-h-[40px] flex-1 rounded-lg bg-mk-forest px-3 text-xs font-bold text-mk-cream"
                        >
                          Input Timbang
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedId(d.id)}
                        data-testid={`manage-btn-${d.code}`}
                        className="min-h-[40px] rounded-lg border border-mk-line bg-mk-paper px-3.5 text-xs font-bold text-mk-deep hover:bg-mk-sage"
                      >
                        Kelola
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* Tab 2: Antrean Verifikasi Jadwal */}
        {activeTab === 'verifikasi' && (
          <section className="mt-5 space-y-3">
            <h2 className="text-xs font-bold tracking-wider text-mk-deep">
              Antrean Verifikasi Jadwal Jemput
            </h2>
            {metrics.pendingVerification.length === 0 ? (
              <div className="mk-card p-6 text-center text-xs text-mk-muted">
                Seluruh jadwal setoran sudah terverifikasi.
              </div>
            ) : (
              metrics.pendingVerification.map((d) => (
                <div key={d.id} className="mk-card p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-mk-moss">
                      {d.code}
                    </span>
                    <StatusTag status={d.status} />
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-mk-ink">
                    {d.donorName}
                  </h3>
                  <p className="mt-0.5 text-xs text-mk-muted">
                    {d.address} · {d.area}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-mk-deep tabular-nums">
                    Pilihan: {dateFromYmd(d.preferredDate)} ({d.preferredSlot}) ·{' '}
                    {liters(d.estimatedLiters)}
                  </p>

                  <div className="mt-3 flex gap-2 border-t border-mk-line pt-3">
                    <button
                      type="button"
                      onClick={() => handleQuickVerify(d)}
                      className="min-h-[42px] flex-1 rounded-xl bg-mk-forest px-3 text-xs font-bold text-mk-cream"
                    >
                      Verifikasi Sekarang
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedId(d.id)}
                      className="min-h-[42px] rounded-xl border border-mk-line bg-mk-paper px-3.5 text-xs font-bold text-mk-deep"
                    >
                      Atur Detail
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* Tab 3: Ringkasan Total Jelantah Terkumpul */}
        {activeTab === 'ringkasan' && (
          <section className="mt-5 space-y-4">
            <div className="mk-card p-4">
              <h2 className="font-display text-lg text-mk-ink">
                Terkumpul per Kategori Penyetor
              </h2>
              <div className="mt-4 space-y-3.5">
                {donorCategoryBreakdown.map((item) => {
                  const pct =
                    metrics.totalCollectedLiters > 0
                      ? Math.round((item.vol / metrics.totalCollectedLiters) * 100)
                      : 0;
                  return (
                    <div key={item.cat}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-mk-deep">{item.cat}</span>
                        <span className="font-mono text-[11px] text-mk-muted tabular-nums">
                          {liters(item.vol)} ({pct}%)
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

            <div className="mk-card p-4">
              <h2 className="font-display text-lg text-mk-ink">
                Catatan Penimbangan Selesai
              </h2>
              <div className="mt-3 divide-y divide-mk-line">
                {deposits
                  .filter((d) => d.status === 'selesai')
                  .map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center justify-between gap-3 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-bold text-mk-deep">{d.donorName}</p>
                        <p className="font-mono text-[10px] text-mk-muted">
                          {d.code} · {dateFromYmd(d.verifiedDate || d.preferredDate)}
                        </p>
                      </div>
                      <div className="shrink-0 text-right font-mono tabular-nums">
                        <p className="font-bold text-mk-ink">{liters(d.actualLiters)}</p>
                        <p className="text-[11px] font-semibold text-mk-forest">
                          {rp(d.totalValue)}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Fixed Bottom Thumb Tab Bar inside Staff Portal */}
      <nav
        aria-label="Navigasi staf"
        className="grid h-[60px] shrink-0 grid-cols-4 items-center border-t border-mk-line bg-mk-paper/95 px-2 backdrop-blur-sm"
      >
        <button
          type="button"
          onClick={() => setActiveTab('setoran')}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'setoran' ? 'text-mk-forest' : 'text-mk-muted'
          }`}
        >
          <ClipboardList className="h-[19px] w-[19px]" />
          <span>Setoran</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('verifikasi')}
          className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'verifikasi' ? 'text-mk-forest' : 'text-mk-muted'
          }`}
        >
          <CalendarCheck className="h-[19px] w-[19px]" />
          <span>Verifikasi ({metrics.pendingVerification.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('ringkasan')}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'ringkasan' ? 'text-mk-forest' : 'text-mk-muted'
          }`}
        >
          <BarChart3 className="h-[19px] w-[19px]" />
          <span>Ringkasan</span>
        </button>

        <Link
          to="/"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-mk-muted hover:text-mk-forest"
        >
          <Home className="h-[19px] w-[19px]" />
          <span>Publik</span>
        </Link>
      </nav>

      {/* Mobile Bottom Sheet inside Phone Frame */}
      <StaffManageModal
        deposit={selectedDeposit}
        staffActor={actorLabel}
        onClose={() => setSelectedId(null)}
        onVerifySchedule={onVerifySchedule}
        onUpdateStatus={onUpdateStatus}
      />
    </PhoneFrameShell>
  );
}
