import React, { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, Scale, X } from 'lucide-react';
import type { Deposit, DepositStatus } from '../../types/minyakku';
import {
  COURIERS,
  dateFromYmd,
  liters,
  PICKUP_SLOTS,
  PRICE_PER_LITER,
  rp,
  stamp,
  STATUS_META,
} from '../../lib/format';
import { StatusTag } from '../../components/Brand';
import type {
  UpdateDepositStatusInput,
  VerifyScheduleInput,
} from '../../data/store';

interface StaffManageModalProps {
  deposit: Deposit | null;
  staffActor: string;
  onClose: () => void;
  onVerifySchedule: (id: string, input: VerifyScheduleInput) => void;
  onUpdateStatus: (id: string, input: UpdateDepositStatusInput) => void;
}

export default function StaffManageModal({
  deposit,
  staffActor,
  onClose,
  onVerifySchedule,
  onUpdateStatus,
}: StaffManageModalProps) {
  const [verifiedDate, setVerifiedDate] = useState('');
  const [verifiedSlot, setVerifiedSlot] = useState(PICKUP_SLOTS[0]);
  const [courierName, setCourierName] = useState(COURIERS[0]);
  const [scheduleNote, setScheduleNote] = useState('');

  const [nextStatus, setNextStatus] = useState<DepositStatus>('dijadwalkan');
  const [actualLiters, setActualLiters] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!deposit) return;
    setVerifiedDate(deposit.verifiedDate || deposit.preferredDate);
    setVerifiedSlot(deposit.verifiedSlot || deposit.preferredSlot);
    setCourierName(deposit.courierName || COURIERS[0]);
    setScheduleNote('');
    setNextStatus(deposit.status);
    setActualLiters(
      deposit.actualLiters != null
        ? String(deposit.actualLiters)
        : String(deposit.estimatedLiters)
    );
    setStatusNote('');
    setFeedback('');
  }, [deposit]);

  if (!deposit) return null;

  const parsedActual = Number(actualLiters);
  const validActual = !Number.isNaN(parsedActual) && parsedActual > 0 ? parsedActual : 0;
  const computedPayout = Math.round(validActual * PRICE_PER_LITER);

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onVerifySchedule(deposit.id, {
      verifiedDate,
      verifiedSlot,
      courierName,
      note: scheduleNote.trim() || undefined,
      actor: staffActor,
    });
    setFeedback('Jadwal jemput berhasil diverifikasi & armada ditugaskan.');
  };

  const handleStatusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nextStatus === 'selesai' && validActual <= 0) {
      setFeedback('Masukkan berat aktual (liter) lebih dari 0.');
      return;
    }
    onUpdateStatus(deposit.id, {
      status: nextStatus,
      actualLiters: nextStatus === 'selesai' ? validActual : deposit.actualLiters,
      note: statusNote.trim() || undefined,
      actor: staffActor,
    });
    setFeedback(`Status diperbarui menjadi ${STATUS_META[nextStatus].label}.`);
  };

  return (
    <div
      className="absolute inset-0 z-50 flex items-end bg-mk-ink/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="manage-modal-title"
      data-testid="staff-manage-modal"
    >
      <div className="mk-scroll max-h-[90%] w-full overflow-y-auto rounded-t-3xl border-t border-mk-line bg-mk-cream shadow-2xl">
        {/* Bottom Sheet Grab Handle & Sticky Header */}
        <div className="sticky top-0 z-10 border-b border-mk-line bg-mk-paper px-5 pb-4 pt-3">
          <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-mk-line" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-mk-moss">
                  {deposit.code}
                </span>
                <StatusTag status={deposit.status} />
              </div>
              <h2
                id="manage-modal-title"
                className="mt-1 font-display text-xl text-mk-ink"
              >
                {deposit.donorName}
              </h2>
              <p className="mt-0.5 text-[11px] text-mk-muted">
                {deposit.donorType} · {deposit.area}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panel"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mk-sage2 text-mk-deep hover:bg-mk-sage"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-4 p-5 pb-8">
          {feedback && (
            <div
              data-testid="manage-feedback"
              className="flex items-center gap-2 rounded-xl border border-mk-forest/25 bg-mk-sage px-3.5 py-2.5 text-xs font-bold text-mk-forest"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}

          {/* Address & Volume Summary */}
          <div className="mk-card p-4 text-xs">
            <p className="text-mk-muted">Alamat &amp; Kontak</p>
            <p className="mt-0.5 font-semibold text-mk-deep">
              {deposit.address} · {deposit.phone}
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-mk-line pt-3">
              <div>
                <span className="text-[11px] text-mk-muted">Estimasi</span>
                <p className="font-mono font-bold text-mk-ink tabular-nums">
                  {liters(deposit.estimatedLiters)}
                </p>
              </div>
              <div>
                <span className="text-[11px] text-mk-muted">Aktual</span>
                <p className="font-mono font-bold text-mk-ink tabular-nums">
                  {liters(deposit.actualLiters)}
                </p>
              </div>
              <div>
                <span className="text-[11px] text-mk-muted">Preferensi</span>
                <p className="font-semibold text-mk-deep">
                  {dateFromYmd(deposit.preferredDate)}
                </p>
              </div>
            </div>
          </div>

          {/* 1. Verifikasi Jadwal Jemput */}
          <form onSubmit={handleVerifySubmit} className="mk-card space-y-3 p-4">
            <div className="flex items-center gap-2">
              <CalendarCheck className="h-4 w-4 text-mk-forest" />
              <h3 className="text-xs font-bold text-mk-ink">
                1. Verifikasi Jadwal Jemput
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="verify-date" className="mk-label">
                  Tanggal
                </label>
                <input
                  id="verify-date"
                  type="date"
                  required
                  value={verifiedDate}
                  onChange={(e) => setVerifiedDate(e.target.value)}
                  className="mk-input py-2 text-xs"
                />
              </div>
              <div>
                <label htmlFor="verify-slot" className="mk-label">
                  Slot Jam
                </label>
                <select
                  id="verify-slot"
                  value={verifiedSlot}
                  onChange={(e) => setVerifiedSlot(e.target.value)}
                  data-testid="manage-time-select"
                  className="mk-input py-2 text-xs"
                >
                  {PICKUP_SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="verify-courier" className="mk-label">
                Petugas Armada
              </label>
              <select
                id="verify-courier"
                value={courierName}
                onChange={(e) => setCourierName(e.target.value)}
                className="mk-input py-2 text-xs"
              >
                {COURIERS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="verify-note" className="mk-label">
                Catatan Jadwal (Opsional)
              </label>
              <input
                id="verify-note"
                type="text"
                value={scheduleNote}
                onChange={(e) => setScheduleNote(e.target.value)}
                placeholder="Hubungi penyetor sebelum tiba"
                className="mk-input py-2 text-xs"
              />
            </div>

            <button
              type="submit"
              data-testid="manage-save-schedule-btn"
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-mk-forest text-xs font-bold text-mk-cream hover:bg-mk-deep"
            >
              {deposit.scheduleVerified
                ? 'Perbarui Jadwal Terverifikasi'
                : 'Verifikasi Jadwal Jemput'}
            </button>
          </form>

          {/* 2. Update Status Setoran & Penimbangan */}
          <form onSubmit={handleStatusSubmit} className="mk-card space-y-3 p-4">
            <div className="flex items-center gap-2">
              <Scale className="h-4 w-4 text-mk-forest" />
              <h3 className="text-xs font-bold text-mk-ink">
                2. Update Status &amp; Berat Aktual
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="update-status" className="mk-label">
                  Status Setoran
                </label>
                <select
                  id="update-status"
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value as DepositStatus)}
                  data-testid="manage-status-select"
                  className="mk-input py-2 text-xs"
                >
                  {(Object.keys(STATUS_META) as DepositStatus[]).map((st) => (
                    <option key={st} value={st}>
                      {STATUS_META[st].label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="actual-liters" className="mk-label">
                  Berat Aktual (L)
                </label>
                <input
                  id="actual-liters"
                  type="number"
                  step="0.1"
                  min="0"
                  data-testid="manage-weight-input"
                  value={actualLiters}
                  onChange={(e) => setActualLiters(e.target.value)}
                  disabled={nextStatus === 'dibatalkan'}
                  className="mk-input py-2 text-xs tabular-nums disabled:opacity-50"
                />
              </div>
            </div>

            {nextStatus === 'selesai' && (
              <div
                data-testid="manage-weight-calc"
                className="rounded-xl bg-mk-goldsoft px-3 py-2 text-xs font-semibold text-mk-ink tabular-nums"
              >
                {validActual} L × {rp(PRICE_PER_LITER)} ={' '}
                <strong className="font-mono">{rp(computedPayout)}</strong>
              </div>
            )}

            <div>
              <label htmlFor="status-note" className="mk-label">
                Catatan Penimbangan (Opsional)
              </label>
              <input
                id="status-note"
                type="text"
                value={statusNote}
                onChange={(e) => setStatusNote(e.target.value)}
                placeholder="Misal: minyak jernih, ditimbang di lokasi"
                className="mk-input py-2 text-xs"
              />
            </div>

            <button
              type="submit"
              data-testid="manage-save-status-btn"
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-mk-gold text-xs font-extrabold text-mk-ink hover:bg-mk-goldsoft"
            >
              Simpan Perubahan Status
            </button>
          </form>

          {/* 3. Timeline Audit */}
          <div className="mk-card p-4">
            <h3 className="text-[11px] font-bold tracking-wider text-mk-deep">
              Riwayat Aktivitas
            </h3>
            <div className="mt-3 space-y-2.5" data-testid="manage-timeline">
              {deposit.timeline.map((ev) => (
                <div
                  key={ev.id}
                  className="border-t border-mk-line pt-2 first:border-t-0 first:pt-0 text-xs"
                >
                  <p className="font-bold text-mk-deep">{ev.action}</p>
                  {ev.note && <p className="mt-0.5 text-[11px] text-mk-muted">{ev.note}</p>}
                  <p className="mt-0.5 font-mono text-[10px] text-mk-muted tabular-nums">
                    {stamp(ev.timestamp)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
