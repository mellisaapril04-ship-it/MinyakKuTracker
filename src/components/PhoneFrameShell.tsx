import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { BrandMark } from './Brand';

export default function PhoneFrameShell({
  children,
  mode = 'public',
}: {
  children: React.ReactNode;
  mode?: 'public' | 'staff';
}) {
  const { pathname } = useLocation();

  const quickLinks = [
    { label: 'Beranda', to: '/' },
    { label: 'Masuk Penyetor', to: '/masuk' },
    { label: 'Ajukan Jemput', to: '/setor' },
    { label: 'Lacak Setoran', to: '/lacak' },
    { label: 'Katalog Sirkular', to: '/katalog' },
    { label: 'Dampak Bersama', to: '/dampak' },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_8%_10%,#F5F1E6_0,transparent_30%),#DFE8E1] lg:flex lg:items-center lg:justify-center lg:gap-20 lg:px-10 lg:py-8">
      {/* Desktop Left Editorial Companion Panel */}
      <aside className="hidden max-w-[310px] flex-col justify-between lg:flex">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <BrandMark size={40} />
          </Link>

          <p className="mk-eyebrow mt-12">
            {mode === 'staff' ? 'Mode Portal Internal Staf' : 'Aplikasi Mobile Web'}
          </p>
          <h1 className="mt-3 font-display text-[54px] leading-[0.94] tracking-tight text-mk-deep">
            MinyakKu
            <br />
            <span className="italic">Tracker</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-mk-muted">
            Platform ekonomi sirkular untuk setoran jelantah yang transparan dan
            berdampak. Dirancang khusus untuk kenyamanan layar ponsel.
          </p>
        </div>

        <div className="mt-10 space-y-2 border-t border-mk-deep/10 pt-6">
          <p className="text-[11px] font-bold tracking-wider text-mk-moss">
            Pintasan Layar
          </p>
          <div className="flex flex-wrap gap-1.5">
            {quickLinks.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-mk-forest text-mk-cream'
                      : 'bg-mk-paper/80 text-mk-deep hover:bg-mk-paper'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-2">
            <Link
              to="/admin"
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                pathname.startsWith('/admin') || pathname.startsWith('/internal')
                  ? 'border-mk-forest bg-mk-forest text-mk-cream'
                  : 'border-mk-forest/25 bg-mk-paper text-mk-forest hover:bg-mk-forest hover:text-mk-cream'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              Portal Internal Staf (/admin)
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Phone Viewport Frame */}
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-mk-cream lg:h-[820px] lg:w-[430px] lg:rounded-[40px] lg:border-[8px] lg:border-white lg:shadow-[0_30px_80px_-20px_rgba(23,52,43,0.35)]">
        {children}
      </div>
    </div>
  );
}
