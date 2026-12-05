import type { DepositStatus, DonorType } from '../types/minyakku';

const TZ = 'Asia/Jakarta';

export const PRICE_PER_LITER = 5000;

export const DONOR_TYPES: DonorType[] = [
  'Rumah Tangga',
  'Warung/UMKM Kuliner',
  'Restoran',
];

export const PICKUP_SLOTS = [
  '08.00–11.00',
  '13.00–16.00',
  '15.00–18.00',
];

export const COURIERS = [
  'Budi Santoso · Armada 01',
  'Raka Pratama · Armada 02',
  'Dimas Wijaya · Armada 03',
];

export const STATUS_META: Record<
  DepositStatus,
  { label: string; bgCls: string; textCls: string; borderCls: string }
> = {
  diajukan: {
    label: 'Diajukan',
    bgCls: 'bg-mk-sage',
    textCls: 'text-mk-forest',
    borderCls: 'border-mk-line',
  },
  dijadwalkan: {
    label: 'Dijadwalkan',
    bgCls: 'bg-[#E3ECF1]',
    textCls: 'text-[#2D5566]',
    borderCls: 'border-[#C9DCE6]',
  },
  dijemput: {
    label: 'Dijemput',
    bgCls: 'bg-mk-goldsoft',
    textCls: 'text-mk-golddark',
    borderCls: 'border-[#E5D3A3]',
  },
  selesai: {
    label: 'Selesai',
    bgCls: 'bg-mk-forest',
    textCls: 'text-mk-cream',
    borderCls: 'border-mk-forest',
  },
  dibatalkan: {
    label: 'Dibatalkan',
    bgCls: 'bg-[#F4E1DC]',
    textCls: 'text-mk-danger',
    borderCls: 'border-[#E6C5BD]',
  },
};

export function rp(amount: number): string {
  return `Rp${Math.round(Math.abs(amount || 0)).toLocaleString('id-ID')}`;
}

export function liters(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value)) return '—';
  return `${Number(value).toLocaleString('id-ID', {
    minimumFractionDigits: value % 1 === 0 ? 0 : 1,
    maximumFractionDigits: 2,
  })} L`;
}

export function dateShort(iso: string): string {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: TZ,
  });
}

export function timeShort(iso: string): string {
  return new Date(iso).toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: TZ,
  });
}

export function stamp(iso: string): string {
  return `${dateShort(iso)} · ${timeShort(iso)} WIB`;
}

export function dateFromYmd(ymd: string | null): string {
  if (!ymd) return '—';
  return new Date(`${ymd}T12:00:00+07:00`).toLocaleDateString('id-ID', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: TZ,
  });
}
