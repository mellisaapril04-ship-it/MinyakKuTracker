import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRICE_PER_LITER, rp } from '../../lib/format';

export default function CatalogPage() {
  const [tab, setTab] = useState<'setor' | 'produk'>('setor');

  return (
    <div className="px-5 pt-6" data-testid="catalog-page">
      <p className="mk-eyebrow">Katalog Sirkular</p>
      <h1 className="mt-1.5 font-display text-3xl text-mk-ink">
        Program &amp; Olahan Jelantah
      </h1>

      <div className="mt-4 grid grid-cols-2 rounded-xl border border-mk-line bg-mk-paper p-1">
        <button
          type="button"
          onClick={() => setTab('setor')}
          className={`min-h-[40px] rounded-lg text-xs font-bold transition-colors ${
            tab === 'setor' ? 'bg-mk-forest text-mk-cream' : 'text-mk-muted'
          }`}
        >
          Setor Jelantah
        </button>
        <button
          type="button"
          onClick={() => setTab('produk')}
          className={`min-h-[40px] rounded-lg text-xs font-bold transition-colors ${
            tab === 'produk' ? 'bg-mk-forest text-mk-cream' : 'text-mk-muted'
          }`}
        >
          Produk Olahan
        </button>
      </div>

      {tab === 'setor' ? (
        <div className="mt-5 space-y-3.5">
          {[
            {
              title: 'Paket Rumah Tangga',
              min: 'Min. 3 Liter',
              desc: 'Pengumpulan harian keluarga dalam botol atau jerigen bersih.',
            },
            {
              title: 'Paket Warung & UMKM',
              min: 'Min. 15 Liter',
              desc: 'Jadwal mingguan rutin dengan bukti timbang digital.',
            },
            {
              title: 'Paket Restoran',
              min: 'Min. 40 Liter',
              desc: 'Dukungan wadah drum dan laporan volume bulanan.',
            },
          ].map((item) => (
            <div key={item.title} className="mk-card p-4">
              <p className="text-[11px] font-bold text-mk-moss">{item.min}</p>
              <h2 className="mt-1 font-display text-xl text-mk-ink">{item.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-mk-muted">{item.desc}</p>
              <div className="mt-4 flex items-center justify-between border-t border-mk-line pt-3">
                <span className="font-mono text-xs font-bold text-mk-forest tabular-nums">
                  {rp(PRICE_PER_LITER)} / L
                </span>
                <Link
                  to="/setor"
                  className="inline-flex items-center gap-1 text-xs font-bold text-mk-forest"
                >
                  Ajukan Jemput
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <div className="overflow-hidden rounded-2xl border border-mk-line bg-mk-sage">
            <img
              src="/src/assets/images/catalog_biodiesel_craft_1796396535223.jpg"
              alt="Produk olahan lilin dan sabun botani sirkular"
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          {[
            {
              title: 'Biodiesel B35 Komersial',
              meta: 'Energi Terbarukan',
              desc: 'Bahan bakar nabati rendah emisi untuk armada logistik.',
            },
            {
              title: 'Lilin Sirkular Amber',
              meta: 'Kerajinan Rumah',
              desc: 'Minyak nabati murni hasil pemurnian ulang dengan minyak esensial.',
            },
            {
              title: 'Sabun Batang Botani',
              meta: 'Kebutuhan Dapur',
              desc: 'Pembersih alami yang lembut dan mudah terurai secara hayati.',
            },
          ].map((prod) => (
            <div key={prod.title} className="mk-card p-4">
              <p className="text-[11px] font-bold text-mk-moss">{prod.meta}</p>
              <h2 className="mt-1 font-display text-lg text-mk-ink">{prod.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-mk-muted">{prod.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
