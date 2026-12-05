import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DONOR_TYPES } from '../../lib/format';
import type { DonorType } from '../../types/minyakku';

const SURVEY_OPTIONS: [string, number][] = [
  ['Pagi hari', 28],
  ['Sore hari', 31],
  ['Akhir pekan', 41],
];

export default function LoginPage() {
  const { signInPublic, registerPublic } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: string } | null)?.from || '/dasbor';

  const [tab, setTab] = useState<'masuk' | 'daftar'>('masuk');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [donorType, setDonorType] = useState<DonorType>('Rumah Tangga');
  const [error, setError] = useState('');
  const [isStaffAttempt, setIsStaffAttempt] = useState(false);
  const [attemptedStaffEmail, setAttemptedStaffEmail] = useState('');
  const [surveyPick, setSurveyPick] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsStaffAttempt(false);

    if (tab === 'masuk') {
      const res = signInPublic(email, password);
      if (!res.ok) {
        setError(res.error || 'Gagal masuk.');
        if (res.isStaffAttempt) {
          setIsStaffAttempt(true);
          setAttemptedStaffEmail(res.attemptedEmail || email);
        }
        return;
      }
      navigate(redirectTo.startsWith('/admin') ? '/dasbor' : redirectTo, {
        replace: true,
      });
    } else {
      const res = registerPublic(name, email, password, donorType);
      if (!res.ok) {
        setError(res.error || 'Gagal mendaftar.');
        if (res.isStaffAttempt) {
          setIsStaffAttempt(true);
          setAttemptedStaffEmail(res.attemptedEmail || email);
        }
        return;
      }
      navigate('/dasbor', { replace: true });
    }
  };

  const fillDemoDepositor = () => {
    setTab('masuk');
    setEmail('siti@rumah.demo');
    setPassword('penyetor123');
    setError('');
    setIsStaffAttempt(false);
  };

  return (
    <div className="px-5 pt-6" data-testid="login-page">
      <p className="mk-eyebrow">Akun Penyetor</p>
      <h1 className="mt-1.5 font-display text-3xl text-mk-ink">
        {tab === 'masuk' ? 'Masuk ke Akun' : 'Daftar Penyetor'}
      </h1>
      <p className="mt-1.5 text-xs leading-relaxed text-mk-muted">
        Pantau penjemputan jelantah dan nilai manfaat yang telah disalurkan.
      </p>

      {/* Main Login Card */}
      <div className="mk-card mt-5 p-5">
        <div className="grid grid-cols-2 rounded-xl border border-mk-line bg-mk-sage2 p-1">
          <button
            type="button"
            onClick={() => {
              setTab('masuk');
              setError('');
              setIsStaffAttempt(false);
            }}
            className={`min-h-[38px] rounded-lg text-xs font-bold transition-colors ${
              tab === 'masuk'
                ? 'bg-mk-paper text-mk-forest shadow-xs'
                : 'text-mk-muted'
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('daftar');
              setError('');
              setIsStaffAttempt(false);
            }}
            className={`min-h-[38px] rounded-lg text-xs font-bold transition-colors ${
              tab === 'daftar'
                ? 'bg-mk-paper text-mk-forest shadow-xs'
                : 'text-mk-muted'
            }`}
          >
            Daftar
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {tab === 'daftar' && (
            <>
              <div>
                <label htmlFor="register-name" className="mk-label">
                  Nama Lengkap / Usaha
                </label>
                <input
                  id="register-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Ibu Dewi Lestari"
                  className="mk-input"
                />
              </div>
              <div>
                <span className="mk-label">Tipe Penyetor</span>
                <div className="grid gap-2">
                  {DONOR_TYPES.map((dt) => (
                    <button
                      key={dt}
                      type="button"
                      onClick={() => setDonorType(dt)}
                      className={`min-h-[42px] rounded-xl border px-3 text-left text-xs font-semibold transition-colors ${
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
            </>
          )}

          <div>
            <label htmlFor="auth-email" className="mk-label">
              Email Penyetor
            </label>
            <input
              id="auth-email"
              type="email"
              required
              data-testid="auth-email-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@rumah.demo"
              className="mk-input"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="mk-label">
              Kata Sandi
            </label>
            <input
              id="auth-password"
              type="password"
              required
              data-testid="auth-password-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="mk-input"
            />
          </div>

          {/* Inline Error + Direct Portal Internal Staf Button */}
          {error && (
            <div
              role="alert"
              data-testid="login-error-box"
              className="rounded-xl border border-[#E6C5BD] bg-[#FBF2F0] p-3.5 text-xs text-mk-danger"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <p className="font-semibold leading-snug">{error}</p>
              </div>

              {isStaffAttempt && (
                <div className="mt-3 border-t border-[#E6C5BD] pt-3">
                  <Link
                    to="/admin"
                    state={{ email: attemptedStaffEmail }}
                    data-testid="error-staff-portal-btn"
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-mk-forest px-4 text-xs font-bold text-mk-cream"
                  >
                    <ShieldCheck className="h-4 w-4 text-mk-gold" />
                    Buka Portal Internal Staf
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            data-testid="auth-submit-btn"
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-mk-forest px-5 text-sm font-bold text-mk-cream transition-colors hover:bg-mk-deep"
          >
            {tab === 'masuk' ? 'Masuk ke Akun' : 'Buat Akun Penyetor'}
            <ArrowRight className="h-4 w-4" />
          </button>

          {tab === 'masuk' && (
            <button
              type="button"
              onClick={fillDemoDepositor}
              className="flex min-h-[42px] w-full items-center justify-center rounded-xl border border-mk-line bg-mk-cream text-xs font-bold text-mk-forest hover:bg-mk-sage"
            >
              Isi Demo Penyetor (siti@rumah.demo)
            </button>
          )}
        </form>

        {/* Persistent bottom card access for Portal Internal Staf */}
        <div className="mt-5 border-t border-mk-line pt-4">
          <p className="text-[11px] font-semibold text-mk-muted">
            Masuk sebagai Staf Operasional atau Admin?
          </p>
          <Link
            to="/admin"
            data-testid="login-card-staff-portal-link"
            className="mt-2.5 flex min-h-[44px] w-full items-center justify-between rounded-xl border border-mk-forest/25 bg-mk-sage px-4 text-xs font-bold text-mk-forest transition-colors hover:bg-mk-forest hover:text-mk-cream"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" />
              Portal Internal Staf
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Pickup Time Survey Card */}
      <div
        data-testid="survey-card"
        className="mt-6 rounded-2xl bg-mk-forest px-5 py-6 text-mk-cream"
      >
        <p className="text-[10px] font-bold tracking-widest text-mk-gold">
          Survei Singkat
        </p>
        <h2 className="mt-2 font-display text-xl leading-snug">
          Kapan waktu jemput yang paling nyaman?
        </h2>
        <div className="mt-4 divide-y divide-white/10 border-t border-white/10">
          {SURVEY_OPTIONS.map(([label, pct]) => (
            <button
              key={label}
              type="button"
              onClick={() => setSurveyPick(label)}
              className="flex min-h-[44px] w-full items-center gap-3 py-2.5 text-left text-xs"
            >
              <span
                className={`h-3.5 w-3.5 shrink-0 rounded-full border ${
                  surveyPick === label
                    ? 'border-mk-gold bg-mk-gold'
                    : 'border-mk-cream/60'
                }`}
              />
              <span className="flex-1 font-medium">{label}</span>
              <span className="font-mono text-mk-cream/80 tabular-nums">{pct}%</span>
            </button>
          ))}
        </div>
        {surveyPick && (
          <p
            data-testid="survey-thanks"
            className="mt-3 rounded-xl bg-white/10 px-3.5 py-2.5 text-xs text-mk-cream"
          >
            Terima kasih, pilihanmu: <strong className="text-mk-gold">{surveyPick}</strong>
          </p>
        )}
      </div>
    </div>
  );
}
