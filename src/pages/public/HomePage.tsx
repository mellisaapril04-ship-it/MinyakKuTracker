import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Droplet, ShieldCheck, Store } from 'lucide-react';
import type { Deposit } from '../../types/minyakku';
import { liters, PRICE_PER_LITER, rp } from '../../lib/format';

export default function HomePage({ deposits }: { deposits: Deposit[] }) {
  const completed = deposits.filter((d) => d.status === 'selesai');
  const totalCollected = completed.reduce(
    (acc, d) => acc + (d.actualLiters ?? d.estimatedLiters),
    0
  );
  const totalValue = completed.reduce((acc, d) => acc + d.totalValue, 0);
  const co2SavedKg = Math.round(totalCollected * 2.48);

  return (
    <div data-testid="home-page" className="px-5 pt-6">
      {/* Mobile Hero */}
      <section>
        <p className="mk-eyebrow">Ekonomi Sirkular Jelantah</p>
        <h1 className="mt-2 font-display text-[36px] leading-[1.06] tracking-tight text-mk-ink">
          Setoran Jelantahmu,
          <br />
          Dampakmu.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-mk-muted">
          Ubah minyak jelantah menjadi manfaat yang bersih, transparan, dan berlandaskan
          prinsip syariah.
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          <Link
            to="/setor"
            data-testid="home-cta-setor"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-mk-forest px-5 text-sm font-bold text-mk-cream transition-colors hover:bg-mk-deep"
          >
            Ajukan Penjemputan
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/katalog"
            className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-mk-line bg-mk-paper px-4 text-xs font-bold text-mk-forest transition-colors hover:bg-mk-sage"
          >
            Lihat Katalog Produk Sirkular
          </Link>
        </div>

        <div className="relative mt-6 overflow-hidden rounded-2xl border border-mk-line bg-mk-sage">
          <img
            src="/src/assets/images/hero_minyakku_circular_1796396534854.jpg"
            alt="Minyak jelantah bersih tersaring dalam botol kaca"
            referrerPolicy="no-referrer"
            className="aspect-[16/10] w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mk-ink/70 via-transparent to-transparent" />
          <div className="absolute bottom-3.5 left-4 right-4 text-mk-cream">
            <p className="text-[10px] font-bold tracking-wider text-mk-gold">
              Akad Jual Beli Terbuka
            </p>
            <p className="mt-0.5 text-xs font-semibold leading-snug">
              Penimbangan digital disaksikan langsung di lokasi jemput
            </p>
          </div>
        </div>
      </section>

      {/* 2x2 Mobile KPI Strip */}
      <section className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-mk-line bg-mk-paper p-3.5">
          <p className="text-[11px] font-semibold text-mk-muted">Jelantah Terkumpul</p>
          <p className="mt-1 font-display text-xl text-mk-ink tabular-nums">
            {liters(totalCollected)}
          </p>
        </div>
        <div className="rounded-xl border border-mk-line bg-mk-paper p-3.5">
          <p className="text-[11px] font-semibold text-mk-muted">Manfaat Disalurkan</p>
          <p className="mt-1 font-display text-xl text-mk-forest tabular-nums">
            {rp(totalValue)}
          </p>
        </div>
        <div className="rounded-xl border border-mk-line bg-mk-paper p-3.5">
          <p className="text-[11px] font-semibold text-mk-muted">Tarif Acuan</p>
          <p className="mt-1 font-display text-xl text-mk-ink tabular-nums">
            {rp(PRICE_PER_LITER)} / L
          </p>
        </div>
        <div className="rounded-xl border border-mk-line bg-mk-paper p-3.5">
          <p className="text-[11px] font-semibold text-mk-muted">CO₂ Dicegah</p>
          <p className="mt-1 font-display text-xl text-mk-ink tabular-nums">
            {co2SavedKg.toLocaleString('id-ID')} kg
          </p>
        </div>
      </section>

      {/* Audience List */}
      <section className="mt-8">
        <p className="mk-eyebrow">Satu Gerakan, Banyak Manfaat</p>
        <h2 className="mt-1 font-display text-2xl text-mk-ink">
          Baik untuk bumi, bernilai untukmu.
        </h2>

        <div className="mt-4 space-y-3">
          {[
            {
              icon: Droplet,
              title: 'Rumah Tangga',
              desc: 'Jelantah dapur tak lagi terbuang ke saluran air. Minimal 3 liter.',
            },
            {
              icon: Store,
              title: 'Warung & UMKM Kuliner',
              desc: 'Jadwal jemput rutin mingguan untuk operasional dapur lebih rapi.',
            },
            {
              icon: Building2,
              title: 'Restoran & Katering',
              desc: 'Penjemputan berkapasitas drum dengan catatan audit volume.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-mk-line bg-mk-paper p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mk-sage text-mk-forest">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-mk-ink">{item.title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-mk-muted">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Transparency Card */}
      <section className="mt-7 rounded-2xl bg-mk-forest p-5 text-mk-cream">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-mk-gold">
          <ShieldCheck className="h-4 w-4" />
          Transparan, Adil, dan Amanah
        </div>
        <h2 className="mt-2 font-display text-2xl leading-snug">
          Nilai timbang dan transaksi disepakati di muka.
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-mk-cream/80">
          Tanpa unsur riba dan ketidakjelasan. Staf memverifikasi jadwal sebelum armada
          datang menimbang di lokasi.
        </p>
        <div className="mt-4 flex gap-2.5">
          <Link
            to="/masuk"
            className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-mk-gold px-4 text-xs font-extrabold text-mk-ink"
          >
            Masuk Penyetor
          </Link>
          <Link
            to="/lacak"
            className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 px-4 text-xs font-bold text-mk-cream"
          >
            Lacak
          </Link>
        </div>
      </section>
    </div>
  );
}
