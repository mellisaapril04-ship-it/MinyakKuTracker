import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, KeyRound, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { BrandMark } from '../../components/Brand';
import PhoneFrameShell from '../../components/PhoneFrameShell';

export default function StaffLoginPage() {
  const { signInStaff } = useAuth();
  const location = useLocation();
  const prefilledEmail =
    (location.state as { email?: string } | null)?.email || '';

  const [email, setEmail] = useState(prefilledEmail);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = signInStaff(email, password);
    if (!res.ok) {
      setError(res.error || 'Gagal masuk ke Portal Internal Staf.');
    }
  };

  const fillDemoStaff = () => {
    setEmail('admin@minyakku.demo');
    setPassword('admin123');
    setError('');
  };

  return (
    <PhoneFrameShell mode="staff">
      <div
        className="mk-scroll flex-1 overflow-y-auto bg-mk-cream"
        data-testid="staff-login-page"
      >
        {/* Top Forest Header Card inside Phone */}
        <div className="bg-mk-forest px-5 pb-7 pt-6 text-mk-cream">
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMark size={30} light />
              <span className="font-display text-lg text-mk-cream">MinyakKu</span>
            </Link>
            <span className="rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-bold tracking-wider text-mk-gold">
              Portal Internal
            </span>
          </div>

          <p className="mt-6 text-[11px] font-bold tracking-wider text-mk-gold">
            Operasional &amp; Verifikasi
          </p>
          <h1 className="mt-1 font-display text-3xl leading-tight text-mk-cream">
            Portal Internal Staf
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-mk-cream/80">
            Khusus staf/admin untuk memverifikasi jadwal jemput, memperbarui status
            setoran, dan memantau total jelantah terkumpul.
          </p>
        </div>

        {/* Login Form Card */}
        <div className="px-5 py-6">
          <div className="mk-card p-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-mk-sage text-mk-forest">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-display text-xl text-mk-ink">Masuk Staf</h2>
                <p className="text-[11px] text-mk-muted">
                  Akun masyarakat tidak dapat masuk di sini
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label htmlFor="staff-email" className="mk-label">
                  Email Staf
                </label>
                <input
                  id="staff-email"
                  type="email"
                  required
                  data-testid="staff-email-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@minyakku.demo"
                  className="mk-input"
                />
              </div>

              <div>
                <label htmlFor="staff-password" className="mk-label">
                  Kata Sandi
                </label>
                <input
                  id="staff-password"
                  type="password"
                  required
                  data-testid="staff-password-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi staf"
                  className="mk-input"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  data-testid="staff-login-error"
                  className="flex items-start gap-2 rounded-xl border border-[#E6C5BD] bg-[#FBF2F0] p-3 text-xs font-semibold text-mk-danger"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="leading-snug">{error}</span>
                </div>
              )}

              <button
                type="submit"
                data-testid="staff-login-submit-btn"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-mk-forest px-5 text-sm font-bold text-mk-cream transition-colors hover:bg-mk-deep"
              >
                Masuk ke Portal Staf
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Demo Credentials Helper */}
            <div className="mt-5 rounded-xl border border-mk-line bg-mk-cream p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-mk-deep">
                <KeyRound className="h-3.5 w-3.5 text-mk-golddark" />
                Akun Demo Staf / Admin
              </div>
              <p className="mt-1.5 font-mono text-[11px] text-mk-muted">
                admin@minyakku.demo · Sandi: admin123
              </p>
              <button
                type="button"
                onClick={fillDemoStaff}
                data-testid="staff-fill-demo-btn"
                className="mt-2.5 flex min-h-[40px] w-full items-center justify-center rounded-lg border border-mk-forest/25 bg-mk-sage text-xs font-bold text-mk-forest transition-colors hover:bg-mk-forest hover:text-mk-cream"
              >
                Isi Otomatis admin@minyakku.demo
              </button>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between text-xs font-semibold text-mk-muted">
            <Link
              to="/"
              data-testid="staff-back-home"
              className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-mk-deep"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Beranda
            </Link>
            <Link
              to="/masuk"
              className="inline-flex min-h-[44px] items-center hover:text-mk-forest"
            >
              Masuk penyetor →
            </Link>
          </div>
        </div>
      </div>
    </PhoneFrameShell>
  );
}
