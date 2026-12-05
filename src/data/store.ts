import type { Deposit, DepositStatus, DonorType } from '../types/minyakku';
import { PRICE_PER_LITER } from '../lib/format';

const STORAGE_KEY = 'minyakku_deposits_v1';

export const INITIAL_DEPOSITS: Deposit[] = [
  {
    id: 'dep-01',
    code: 'MK-2026-0419',
    userEmail: 'siti@rumah.demo',
    donorName: 'Ibu Siti Aminah',
    donorType: 'Rumah Tangga',
    phone: '0812-8490-2211',
    address: 'Jl. Kemang Timur No. 14, Mampang Prapatan',
    area: 'Jakarta Selatan',
    estimatedLiters: 6.5,
    actualLiters: null,
    pricePerLiter: PRICE_PER_LITER,
    totalValue: 0,
    preferredDate: '2026-12-05',
    preferredSlot: '08.00–11.00',
    verifiedDate: null,
    verifiedSlot: null,
    scheduleVerified: false,
    courierName: null,
    status: 'diajukan',
    createdAt: '2026-12-04T07:45:00+07:00',
    notes: 'Tersimpan di dua jerigen 5L bersih bertutup rapat.',
    timeline: [
      {
        id: 'ev-101',
        timestamp: '2026-12-04T07:45:00+07:00',
        actor: 'Ibu Siti Aminah',
        action: 'Pengajuan jemput dibuat',
        note: 'Estimasi 6,5 L · Permintaan slot pagi 08.00–11.00',
      },
    ],
  },
  {
    id: 'dep-02',
    code: 'MK-2026-0418',
    userEmail: 'warung@berkah.demo',
    donorName: 'Warung Berkah Ibu Lina',
    donorType: 'Warung/UMKM Kuliner',
    phone: '0813-7721-9034',
    address: 'Jl. Tebet Raya No. 88, Tebet Timur',
    area: 'Jakarta Selatan',
    estimatedLiters: 24.0,
    actualLiters: null,
    pricePerLiter: PRICE_PER_LITER,
    totalValue: 0,
    preferredDate: '2026-12-05',
    preferredSlot: '13.00–16.00',
    verifiedDate: null,
    verifiedSlot: null,
    scheduleVerified: false,
    courierName: null,
    status: 'diajukan',
    createdAt: '2026-12-04T06:20:00+07:00',
    notes: 'Pengumpulan rutin mingguan, akses mobil boks tersedia di halaman belakang.',
    timeline: [
      {
        id: 'ev-102',
        timestamp: '2026-12-04T06:20:00+07:00',
        actor: 'Warung Berkah Ibu Lina',
        action: 'Pengajuan jemput dibuat',
        note: 'Estimasi 24 L · Menunggu verifikasi jadwal staf',
      },
    ],
  },
  {
    id: 'dep-03',
    code: 'MK-2026-0417',
    userEmail: 'dapur.nusantara@resto.demo',
    donorName: 'Dapur Nusantara Sentral',
    donorType: 'Restoran',
    phone: '0811-9045-3302',
    address: 'Jl. Senopati No. 41, Kebayoran Baru',
    area: 'Jakarta Selatan',
    estimatedLiters: 45.0,
    actualLiters: null,
    pricePerLiter: PRICE_PER_LITER,
    totalValue: 0,
    preferredDate: '2026-12-04',
    preferredSlot: '15.00–18.00',
    verifiedDate: '2026-12-04',
    verifiedSlot: '15.00–18.00',
    scheduleVerified: true,
    courierName: 'Raka Pratama · Armada 02',
    status: 'dijemput',
    createdAt: '2026-12-03T16:10:00+07:00',
    notes: 'Drum 50L siap di area loading dock.',
    timeline: [
      {
        id: 'ev-103a',
        timestamp: '2026-12-03T16:10:00+07:00',
        actor: 'Dapur Nusantara Sentral',
        action: 'Pengajuan jemput dibuat',
        note: 'Estimasi 45 L',
      },
      {
        id: 'ev-103b',
        timestamp: '2026-12-03T17:05:00+07:00',
        actor: 'Staf Operasional (admin@minyakku.demo)',
        action: 'Jadwal jemput diverifikasi',
        note: 'Raka Pratama · Armada 02 ditugaskan untuk 04 Des · 15.00–18.00',
      },
      {
        id: 'ev-103c',
        timestamp: '2026-12-04T15:18:00+07:00',
        actor: 'Staf Operasional (admin@minyakku.demo)',
        action: 'Status diubah ke Dijemput',
        note: 'Armada tiba di lokasi untuk penimbangan.',
      },
    ],
  },
  {
    id: 'dep-04',
    code: 'MK-2026-0416',
    userEmail: 'rahmat@rumah.demo',
    donorName: 'Bapak Rahmat Hidayat',
    donorType: 'Rumah Tangga',
    phone: '0856-1182-4490',
    address: 'Perum Bintaro Jaya Sektor 5 Blok B2/9',
    area: 'Tangerang Selatan',
    estimatedLiters: 9.0,
    actualLiters: null,
    pricePerLiter: PRICE_PER_LITER,
    totalValue: 0,
    preferredDate: '2026-12-05',
    preferredSlot: '08.00–11.00',
    verifiedDate: '2026-12-05',
    verifiedSlot: '08.00–11.00',
    scheduleVerified: true,
    courierName: 'Budi Santoso · Armada 01',
    status: 'dijadwalkan',
    createdAt: '2026-12-03T14:22:00+07:00',
    notes: 'Titip di pos satpam jika belum di rumah.',
    timeline: [
      {
        id: 'ev-104a',
        timestamp: '2026-12-03T14:22:00+07:00',
        actor: 'Bapak Rahmat Hidayat',
        action: 'Pengajuan jemput dibuat',
        note: 'Estimasi 9 L',
      },
      {
        id: 'ev-104b',
        timestamp: '2026-12-03T15:00:00+07:00',
        actor: 'Staf Operasional (admin@minyakku.demo)',
        action: 'Jadwal jemput diverifikasi',
        note: 'Slot pagi 08.00–11.00 dikonfirmasi bersama Budi Santoso.',
      },
    ],
  },
  {
    id: 'dep-05',
    code: 'MK-2026-0415',
    userEmail: 'ayamgoreng.mba@umkm.demo',
    donorName: 'Ayam Goreng Mbok Sari',
    donorType: 'Warung/UMKM Kuliner',
    phone: '0812-3309-8871',
    address: 'Jl. Margonda Raya No. 212, Beji',
    area: 'Depok',
    estimatedLiters: 18.5,
    actualLiters: null,
    pricePerLiter: PRICE_PER_LITER,
    totalValue: 0,
    preferredDate: '2026-12-05',
    preferredSlot: '13.00–16.00',
    verifiedDate: '2026-12-05',
    verifiedSlot: '13.00–16.00',
    scheduleVerified: true,
    courierName: 'Dimas Wijaya · Armada 03',
    status: 'dijadwalkan',
    createdAt: '2026-12-03T11:40:00+07:00',
    timeline: [
      {
        id: 'ev-105a',
        timestamp: '2026-12-03T11:40:00+07:00',
        actor: 'Ayam Goreng Mbok Sari',
        action: 'Pengajuan jemput dibuat',
        note: 'Estimasi 18,5 L',
      },
      {
        id: 'ev-105b',
        timestamp: '2026-12-03T12:15:00+07:00',
        actor: 'Staf Operasional (admin@minyakku.demo)',
        action: 'Jadwal jemput diverifikasi',
        note: 'Dijadwalkan ke rute Depok siang.',
      },
    ],
  },
  {
    id: 'dep-06',
    code: 'MK-2026-0414',
    userEmail: 'siti@rumah.demo',
    donorName: 'Ibu Siti Aminah',
    donorType: 'Rumah Tangga',
    phone: '0812-8490-2211',
    address: 'Jl. Kemang Timur No. 14, Mampang Prapatan',
    area: 'Jakarta Selatan',
    estimatedLiters: 5.0,
    actualLiters: 5.5,
    pricePerLiter: PRICE_PER_LITER,
    totalValue: 27500,
    preferredDate: '2026-11-28',
    preferredSlot: '08.00–11.00',
    verifiedDate: '2026-11-28',
    verifiedSlot: '08.00–11.00',
    scheduleVerified: true,
    courierName: 'Budi Santoso · Armada 01',
    status: 'selesai',
    createdAt: '2026-11-27T09:15:00+07:00',
    notes: 'Minyak bersih tanpa endapan air.',
    timeline: [
      {
        id: 'ev-106a',
        timestamp: '2026-11-27T09:15:00+07:00',
        actor: 'Ibu Siti Aminah',
        action: 'Pengajuan jemput dibuat',
        note: 'Estimasi 5 L',
      },
      {
        id: 'ev-106b',
        timestamp: '2026-11-28T10:12:00+07:00',
        actor: 'Staf Operasional (admin@minyakku.demo)',
        action: 'Setoran selesai & ditimbang',
        note: 'Berat aktual 5,5 L · Nilai Rp27.500 disalurkan.',
      },
    ],
  },
  {
    id: 'dep-07',
    code: 'MK-2026-0413',
    userEmail: 'dapur.nusantara@resto.demo',
    donorName: 'Dapur Nusantara Sentral',
    donorType: 'Restoran',
    phone: '0811-9045-3302',
    address: 'Jl. Senopati No. 41, Kebayoran Baru',
    area: 'Jakarta Selatan',
    estimatedLiters: 60.0,
    actualLiters: 62.0,
    pricePerLiter: PRICE_PER_LITER,
    totalValue: 310000,
    preferredDate: '2026-11-25',
    preferredSlot: '15.00–18.00',
    verifiedDate: '2026-11-25',
    verifiedSlot: '15.00–18.00',
    scheduleVerified: true,
    courierName: 'Raka Pratama · Armada 02',
    status: 'selesai',
    createdAt: '2026-11-24T13:00:00+07:00',
    timeline: [
      {
        id: 'ev-107a',
        timestamp: '2026-11-24T13:00:00+07:00',
        actor: 'Dapur Nusantara Sentral',
        action: 'Pengajuan jemput dibuat',
      },
      {
        id: 'ev-107b',
        timestamp: '2026-11-25T16:40:00+07:00',
        actor: 'Staf Operasional (admin@minyakku.demo)',
        action: 'Setoran selesai & ditimbang',
        note: 'Berat aktual 62 L · Nilai Rp310.000 disalurkan.',
      },
    ],
  },
  {
    id: 'dep-08',
    code: 'MK-2026-0412',
    userEmail: 'warung@berkah.demo',
    donorName: 'Warung Berkah Ibu Lina',
    donorType: 'Warung/UMKM Kuliner',
    phone: '0813-7721-9034',
    address: 'Jl. Tebet Raya No. 88, Tebet Timur',
    area: 'Jakarta Selatan',
    estimatedLiters: 30.0,
    actualLiters: 29.0,
    pricePerLiter: PRICE_PER_LITER,
    totalValue: 145000,
    preferredDate: '2026-11-22',
    preferredSlot: '13.00–16.00',
    verifiedDate: '2026-11-22',
    verifiedSlot: '13.00–16.00',
    scheduleVerified: true,
    courierName: 'Dimas Wijaya · Armada 03',
    status: 'selesai',
    createdAt: '2026-11-21T10:05:00+07:00',
    timeline: [
      {
        id: 'ev-108a',
        timestamp: '2026-11-21T10:05:00+07:00',
        actor: 'Warung Berkah Ibu Lina',
        action: 'Pengajuan jemput dibuat',
      },
      {
        id: 'ev-108b',
        timestamp: '2026-11-22T14:25:00+07:00',
        actor: 'Staf Operasional (admin@minyakku.demo)',
        action: 'Setoran selesai & ditimbang',
        note: 'Berat aktual 29 L · Nilai Rp145.000 disalurkan.',
      },
    ],
  },
  {
    id: 'dep-09',
    code: 'MK-2026-0411',
    userEmail: 'kantin.sehat@resto.demo',
    donorName: 'Kantin Sehat Sudirman',
    donorType: 'Restoran',
    phone: '0815-8812-3041',
    address: 'Jl. Jend. Sudirman Kav. 52, SCBD',
    area: 'Jakarta Selatan',
    estimatedLiters: 120.0,
    actualLiters: 122.0,
    pricePerLiter: PRICE_PER_LITER,
    totalValue: 610000,
    preferredDate: '2026-11-18',
    preferredSlot: '08.00–11.00',
    verifiedDate: '2026-11-18',
    verifiedSlot: '08.00–11.00',
    scheduleVerified: true,
    courierName: 'Budi Santoso · Armada 01',
    status: 'selesai',
    createdAt: '2026-11-17T08:30:00+07:00',
    timeline: [
      {
        id: 'ev-109a',
        timestamp: '2026-11-17T08:30:00+07:00',
        actor: 'Kantin Sehat Sudirman',
        action: 'Pengajuan jemput dibuat',
      },
      {
        id: 'ev-109b',
        timestamp: '2026-11-18T10:50:00+07:00',
        actor: 'Staf Operasional (admin@minyakku.demo)',
        action: 'Setoran selesai & ditimbang',
        note: 'Berat aktual 122 L · Nilai Rp610.000 disalurkan.',
      },
    ],
  },
  {
    id: 'dep-10',
    code: 'MK-2026-0410',
    userEmail: 'keluarga.arya@rumah.demo',
    donorName: 'Keluarga Arya Pratama',
    donorType: 'Rumah Tangga',
    phone: '0878-4410-9912',
    address: 'Jl. Wijaya Kusuma No. 7, Cilandak',
    area: 'Jakarta Selatan',
    estimatedLiters: 4.0,
    actualLiters: null,
    pricePerLiter: PRICE_PER_LITER,
    totalValue: 0,
    preferredDate: '2026-11-15',
    preferredSlot: '15.00–18.00',
    verifiedDate: null,
    verifiedSlot: null,
    scheduleVerified: false,
    courierName: null,
    status: 'dibatalkan',
    createdAt: '2026-11-14T15:00:00+07:00',
    notes: 'Dibatalkan penyetor karena penjadwalan ulang keluar kota.',
    timeline: [
      {
        id: 'ev-110a',
        timestamp: '2026-11-14T15:00:00+07:00',
        actor: 'Keluarga Arya Pratama',
        action: 'Pengajuan jemput dibuat',
      },
      {
        id: 'ev-110b',
        timestamp: '2026-11-15T09:10:00+07:00',
        actor: 'Staf Operasional (admin@minyakku.demo)',
        action: 'Setoran dibatalkan',
        note: 'Penyetor mengonfirmasi penjadwalan ulang pekan depan.',
      },
    ],
  },
];

export function loadDeposits(): Deposit[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DEPOSITS));
      return INITIAL_DEPOSITS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_DEPOSITS;
  } catch {
    return INITIAL_DEPOSITS;
  }
}

export function saveDeposits(deposits: Deposit[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(deposits));
  } catch {
    // Ignore storage quota issues in restricted modes
  }
}

export function resetDeposits(): Deposit[] {
  saveDeposits(INITIAL_DEPOSITS);
  return INITIAL_DEPOSITS;
}

export interface CreateDepositInput {
  userEmail: string;
  donorName: string;
  donorType: DonorType;
  phone: string;
  address: string;
  area: string;
  estimatedLiters: number;
  preferredDate: string;
  preferredSlot: string;
  notes?: string;
}

export function createDepositInList(
  list: Deposit[],
  input: CreateDepositInput
): { deposits: Deposit[]; created: Deposit } {
  const num = 420 + list.length;
  const code = `MK-2026-0${num}`;
  const now = new Date().toISOString();
  const created: Deposit = {
    id: `dep-${Date.now()}`,
    code,
    userEmail: input.userEmail,
    donorName: input.donorName,
    donorType: input.donorType,
    phone: input.phone,
    address: input.address,
    area: input.area,
    estimatedLiters: Number(input.estimatedLiters),
    actualLiters: null,
    pricePerLiter: PRICE_PER_LITER,
    totalValue: 0,
    preferredDate: input.preferredDate,
    preferredSlot: input.preferredSlot,
    verifiedDate: null,
    verifiedSlot: null,
    scheduleVerified: false,
    courierName: null,
    status: 'diajukan',
    createdAt: now,
    notes: input.notes,
    timeline: [
      {
        id: `ev-${Date.now()}`,
        timestamp: now,
        actor: input.donorName,
        action: 'Pengajuan jemput dibuat',
        note: `Estimasi ${input.estimatedLiters} L · Slot pilihan ${input.preferredSlot}`,
      },
    ],
  };
  const deposits = [created, ...list];
  saveDeposits(deposits);
  return { deposits, created };
}

export interface VerifyScheduleInput {
  verifiedDate: string;
  verifiedSlot: string;
  courierName: string;
  note?: string;
  actor: string;
}

export function verifyScheduleInList(
  list: Deposit[],
  id: string,
  input: VerifyScheduleInput
): Deposit[] {
  const now = new Date().toISOString();
  const next = list.map((d) => {
    if (d.id !== id) return d;
    const nextStatus: DepositStatus =
      d.status === 'diajukan' ? 'dijadwalkan' : d.status;
    return {
      ...d,
      verifiedDate: input.verifiedDate,
      verifiedSlot: input.verifiedSlot,
      courierName: input.courierName,
      scheduleVerified: true,
      status: nextStatus,
      timeline: [
        ...d.timeline,
        {
          id: `ev-${Date.now()}`,
          timestamp: now,
          actor: input.actor,
          action: 'Jadwal jemput diverifikasi',
          note: `${input.courierName} · ${input.verifiedDate} (${input.verifiedSlot})${
            input.note ? ` — ${input.note}` : ''
          }`,
        },
      ],
    };
  });
  saveDeposits(next);
  return next;
}

export interface UpdateDepositStatusInput {
  status: DepositStatus;
  actualLiters?: number | null;
  note?: string;
  actor: string;
}

export function updateDepositStatusInList(
  list: Deposit[],
  id: string,
  input: UpdateDepositStatusInput
): Deposit[] {
  const now = new Date().toISOString();
  const next = list.map((d) => {
    if (d.id !== id) return d;
    const resolvedActual =
      input.actualLiters != null && input.actualLiters > 0
        ? Number(input.actualLiters)
        : d.actualLiters;
    const resolvedTotal =
      input.status === 'selesai' && resolvedActual != null
        ? Math.round(resolvedActual * d.pricePerLiter)
        : input.status === 'dibatalkan'
        ? 0
        : d.totalValue;

    const statusLabelMap: Record<DepositStatus, string> = {
      diajukan: 'Diajukan',
      dijadwalkan: 'Dijadwalkan',
      dijemput: 'Dijemput',
      selesai: 'Selesai',
      dibatalkan: 'Dibatalkan',
    };

    const actionText =
      input.status === 'selesai' && resolvedActual != null
        ? `Setoran selesai · Berat aktual ${resolvedActual} L`
        : `Status diperbarui ke ${statusLabelMap[input.status]}`;

    return {
      ...d,
      status: input.status,
      actualLiters: resolvedActual,
      totalValue: resolvedTotal,
      timeline: [
        ...d.timeline,
        {
          id: `ev-${Date.now()}`,
          timestamp: now,
          actor: input.actor,
          action: actionText,
          note:
            input.note ||
            (input.status === 'selesai' && resolvedActual != null
              ? `Nilai manfaat Rp${resolvedTotal.toLocaleString('id-ID')} siap dicairkan.`
              : undefined),
        },
      ],
    };
  });
  saveDeposits(next);
  return next;
}
