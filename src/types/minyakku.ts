export type UserRole = 'user' | 'admin';

export type DonorType = 'Rumah Tangga' | 'Warung/UMKM Kuliner' | 'Restoran';

export type DepositStatus =
  | 'diajukan'
  | 'dijadwalkan'
  | 'dijemput'
  | 'selesai'
  | 'dibatalkan';

export interface AuthUser {
  email: string;
  name: string;
  role: UserRole;
  donorType?: DonorType;
  title?: string;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  note?: string;
}

export interface Deposit {
  id: string;
  code: string;
  userEmail: string;
  donorName: string;
  donorType: DonorType;
  phone: string;
  address: string;
  area: string;
  estimatedLiters: number;
  actualLiters: number | null;
  pricePerLiter: number;
  totalValue: number;
  preferredDate: string;
  preferredSlot: string;
  verifiedDate: string | null;
  verifiedSlot: string | null;
  scheduleVerified: boolean;
  courierName: string | null;
  status: DepositStatus;
  createdAt: string;
  notes?: string;
  timeline: TimelineEvent[];
}
