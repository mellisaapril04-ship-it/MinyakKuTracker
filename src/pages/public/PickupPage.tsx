import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  DONOR_TYPES,
  PICKUP_SLOTS,
  PRICE_PER_LITER,
  rp,
} from '../../lib/format';
import type { CreateDepositInput } from '../../data/store';
import type { Deposit, DonorType } from '../../types/minyakku';

export default function PickupPage({
  onCreateDeposit,
}: {
  onCreateDeposit: (input: CreateDepositInput) => Deposit;
}) {
  const { user } = useAuth();
  const [donorName, setDonorName] = useState(
    user?.role === 'user' ? user.name : ''
  );
  const [donorType, setDonorType] = useState<DonorType>(
    user?.donorType || 'Rumah Tangga'
  );
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('Jakarta Selatan');
  const [address, setAddress] = useState('');
  const [estimatedLiters, setEstimatedLiters] = useState('5');
  const [preferredDate, setPreferredDate] = useState('2026-12-06');
  const [preferredSlot, setPreferredSlot] = useState(PICKUP_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState<Deposit | null>(null);

  const litersNum = Math.max(0, Number(estimatedLiters) || 0);
  const estimatedRp = Math.round(litersNum * PRICE_PER_LITER);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = onCreateDeposit({
      userEmail: user?.email || 'tamu@rumah.demo',
      donorName: donorName.trim(),
      donorType,
      phone: phone.trim(),
      address: address.trim(),
      area: area.trim(),
      estimatedLiters: litersNum,
      preferredDate,
      preferredSlot,
      notes: notes.trim() || undefined,
    });
    setSubmitted(created);
  };

  if (submitted) {
    return (
      <div className="px-5 pt-6" data-testid="pickup-success">
        <div className="mk-card p-5">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mk-sage text-mk-forest">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <p className="mt-3 mk-eyebrow">Pengajuan Terkirim</p>
          <h1 className="mt-1 font-display text-2xl text-mk-ink">
            Kode: <span className="font-mono">{submitted.code}</span>
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-mk-muted">
            Permintaan penjemputan masuk ke antrean verifikasi staf internal.
          </p>

          <div className="mt-4 space-y-2.5 rounded-xl border border-mk-line bg-mk-cream p-3.5 text-xs">
            <div className="flex justify-between">
              <span className="text-mk-muted">Estimasi</span>
              <strong className="font-mono tabular-nums">{submitted.estimatedLiters} L</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-mk-muted">Perkiraan Nilai</span>
              <strong className="font-mono text-mk-forest tabular-nums">
                {rp(submitted.estimatedLiters * PRICE_PER_LITER)}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-mk-muted">Jadwal Pilihan</span>
              <strong>{submitted.preferredDate} · {submitted.preferredSlot}</strong>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2.5">
            <Link
              to={`/lacak?kode=${submitted.code}`}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-mk-forest text-xs font-bold text-mk-cream"
            >
              Lacak Setoran Ini
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setSubmitted(null)}
              className="flex min-h-[42px] items-center justify-center rounded-xl border border-mk-line bg-mk-paper text-xs font-bold text-mk-deep"
            >
              Ajukan Setoran Lain
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-5 pt-6" data-testid="pickup-page">
      <p className="mk-eyebrow">Pengajuan Penjemputan</p>
      <h1 className="mt-1.5 font-display text-3xl text-mk-ink">
        Jadwalkan Jemput Baru
      </h1>
      <p className="mt-1.5 text-xs text-mk-muted">
        Pengajuan langsung masuk ke daftar verifikasi Portal Internal Staf.
      </p>

      <form onSubmit={handleSubmit} className="mk-card mt-5 space-y-3.5 p-5">
        <div>
          <label htmlFor="pickup-name" className="mk-label">
            Nama Penyetor / Usaha
          </label>
          <input
            id="pickup-name"
            type="text"
            required
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder="Contoh: Ibu Rina / Warung Jaya"
            className="mk-input"
          />
        </div>

        <div>
          <label htmlFor="pickup-phone" className="mk-label">
            Nomor WhatsApp
          </label>
          <input
            id="pickup-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0812-xxxx-xxxx"
            className="mk-input"
          />
        </div>

        <div>
          <span className="mk-label">Kategori Penyetor</span>
          <div className="grid gap-2">
            {DONOR_TYPES.map((dt) => (
              <button
                key={dt}
                type="button"
                onClick={() => setDonorType(dt)}
                className={`min-h-[40px] rounded-xl border px-3 text-left text-xs font-bold transition-colors ${
                  donorType === dt
                    ? 'border-mk-forest bg-mk-forest text-mk-cream'
                    : 'border-mk-line bg-mk-cream text-mk-deep'
                }`}
              >
                {dt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="pickup-area" className="mk-label">
            Wilayah
          </label>
          <input
            id="pickup-area"
            type="text"
            required
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="mk-input"
          />
        </div>

        <div>
          <label htmlFor="pickup-address" className="mk-label">
            Alamat Lengkap
          </label>
          <input
            id="pickup-address"
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Jalan, nomor rumah, patokan"
            className="mk-input"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="pickup-liters" className="mk-label">
              Estimasi (Liter)
            </label>
            <input
              id="pickup-liters"
              type="number"
              min="1"
              step="0.5"
              required
              value={estimatedLiters}
              onChange={(e) => setEstimatedLiters(e.target.value)}
              className="mk-input tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="pickup-date" className="mk-label">
              Tanggal Pilihan
            </label>
            <input
              id="pickup-date"
              type="date"
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="mk-input"
            />
          </div>
        </div>

        <div>
          <label htmlFor="pickup-slot" className="mk-label">
            Slot Waktu Jemput
          </label>
          <select
            id="pickup-slot"
            value={preferredSlot}
            onChange={(e) => setPreferredSlot(e.target.value)}
            className="mk-input"
          >
            {PICKUP_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot} WIB
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pickup-notes" className="mk-label">
            Catatan (Opsional)
          </label>
          <input
            id="pickup-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Misal: jerigen 5L di teras"
            className="mk-input"
          />
        </div>

        <div className="rounded-xl bg-mk-goldsoft/60 px-4 py-3 text-xs text-mk-ink">
          Perkiraan nilai:{' '}
          <strong className="font-mono tabular-nums">
            {litersNum} L × {rp(PRICE_PER_LITER)} = {rp(estimatedRp)}
          </strong>
        </div>

        <button
          type="submit"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-mk-forest text-sm font-bold text-mk-cream hover:bg-mk-deep"
        >
          Kirim Pengajuan Jemput
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
