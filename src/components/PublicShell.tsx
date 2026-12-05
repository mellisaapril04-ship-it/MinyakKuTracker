import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Droplet,
  Home,
  LogIn,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandMark } from './Brand';
import PhoneFrameShell from './PhoneFrameShell';

const MENU_SCREENS = [
  ['Beranda', '/'],
  ['Masuk Penyetor', '/masuk'],
  ['Ajukan Jemput', '/setor'],
  ['Lacak Setoran', '/lacak'],
  ['Katalog Sirkular', '/katalog'],
  ['Dampak Bersama', '/dampak'],
  ['Dasbor Saya', '/dasbor'],
];

export default function PublicShell() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setMenuOpen(false);
  }, [pathname]);

  const tabClass = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
      isActive ? 'text-mk-forest' : 'text-mk-muted hover:text-mk-deep'
    }`;

  return (
    <PhoneFrameShell mode="public">
      {/* Compact Mobile Top Bar (52px) */}
      <header className="sticky top-0 z-20 flex h-[54px] shrink-0 items-center justify-between border-b border-mk-line bg-mk-cream/95 px-4 backdrop-blur-sm">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-display text-lg tracking-tight text-mk-forest whitespace-nowrap"
        >
          <BrandMark size={28} />
          <span>MinyakKu</span>
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Buka menu navigasi"
          data-testid="floating-menu-btn"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-mk-gold text-mk-ink transition-transform active:scale-95"
        >
          <Menu className="h-4 w-4" />
        </button>
      </header>

      {/* Scrollable Phone Viewport Content */}
      <div
        ref={scrollRef}
        className="mk-scroll flex-1 overflow-y-auto pb-6"
        data-testid="screen-scroll"
      >
        <Outlet />

        {/* Quiet Mobile Footer inside Scroll Area */}
        <footer className="mt-8 border-t border-mk-line bg-mk-paper px-5 py-7">
          <p className="font-display text-lg text-mk-forest">MinyakKu Tracker</p>
          <p className="mt-1.5 text-xs leading-relaxed text-mk-muted">
            Platform ekonomi sirkular setoran minyak jelantah yang transparan, adil, dan
            amanah.
          </p>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-mk-deep">
            <Link to="/katalog" className="hover:text-mk-forest">
              Katalog
            </Link>
            <Link to="/dampak" className="hover:text-mk-forest">
              Dampak
            </Link>
            <Link to="/lacak" className="hover:text-mk-forest">
              Lacak
            </Link>
            <Link to="/masuk" className="hover:text-mk-forest">
              Masuk
            </Link>
          </div>

          <div className="mt-5 border-t border-mk-line pt-4">
            <Link
              to="/admin"
              data-testid="footer-staff-portal-link"
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl bg-mk-forest px-4 py-2.5 text-xs font-bold text-mk-cream transition-colors hover:bg-mk-deep"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-mk-gold" />
                Portal Internal Staf
              </span>
              <ArrowRight className="h-4 w-4 text-mk-gold" />
            </Link>
          </div>

          <p className="mt-4 text-[11px] text-mk-muted">
            © 2026 MinyakKu Tracker · Rp5.000 / liter bersih
          </p>
        </footer>
      </div>

      {/* Fixed Bottom Thumb Tab Bar (compact 60px) */}
      <nav
        aria-label="Navigasi bawah"
        className="grid h-[60px] shrink-0 grid-cols-4 items-center border-t border-mk-line bg-mk-paper/95 px-2 backdrop-blur-sm"
      >
        <NavLink to="/" end className={tabClass}>
          <Home className="h-[19px] w-[19px]" />
          <span>Beranda</span>
        </NavLink>
        <NavLink to="/setor" className={tabClass}>
          <Droplet className="h-[19px] w-[19px]" />
          <span>Setor</span>
        </NavLink>
        <NavLink to="/lacak" className={tabClass}>
          <Search className="h-[19px] w-[19px]" />
          <span>Lacak</span>
        </NavLink>
        {user?.role === 'user' ? (
          <NavLink to="/dasbor" className={tabClass}>
            <User className="h-[19px] w-[19px]" />
            <span>Dasbor</span>
          </NavLink>
        ) : (
          <NavLink to="/masuk" className={tabClass}>
            <LogIn className="h-[19px] w-[19px]" />
            <span>Masuk</span>
          </NavLink>
        )}
      </nav>

      {/* Fullscreen Overlay Menu inside Phone Frame */}
      {menuOpen && (
        <div
          className="absolute inset-0 z-40 flex flex-col overflow-y-auto bg-mk-cream px-5 pb-8 pt-4 mk-scroll"
          data-testid="screen-menu"
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2.5">
              <BrandMark size={30} />
              <span className="font-display text-lg text-mk-forest">MinyakKu</span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Tutup menu"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-mk-sage2 text-mk-deep hover:bg-mk-sage"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mk-eyebrow mt-8">Jelajahi Layar Publik</p>
          <ul className="mt-2 divide-y divide-mk-line">
            {MENU_SCREENS.map(([label, to]) => {
              const active = to === '/' ? pathname === '/' : pathname.startsWith(to);
              return (
                <li key={to}>
                  <Link
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[46px] items-center justify-between py-2.5 text-sm font-semibold ${
                      active ? 'text-mk-forest font-bold' : 'text-mk-deep'
                    }`}
                  >
                    <span>{label}</span>
                    <ArrowRight className="h-4 w-4 text-mk-muted" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 border-t border-mk-line pt-5">
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[46px] items-center justify-between rounded-xl bg-mk-forest px-4 py-3 text-xs font-bold text-mk-cream"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-mk-gold" />
                Masuk Portal Internal Staf
              </span>
              <ArrowRight className="h-4 w-4 text-mk-gold" />
            </Link>
          </div>

          {user?.role === 'user' && (
            <button
              type="button"
              onClick={() => {
                logout();
                setMenuOpen(false);
                navigate('/masuk');
              }}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-xs font-bold text-mk-danger"
            >
              <LogOut className="h-4 w-4" />
              Keluar dari {user.name}
            </button>
          )}
        </div>
      )}
    </PhoneFrameShell>
  );
}
