/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PublicShell from './components/PublicShell';
import HomePage from './pages/public/HomePage';
import LoginPage from './pages/public/LoginPage';
import CatalogPage from './pages/public/CatalogPage';
import ImpactPage from './pages/public/ImpactPage';
import PickupPage from './pages/public/PickupPage';
import TrackPage from './pages/public/TrackPage';
import UserDashboardPage from './pages/public/UserDashboardPage';
import StaffLoginPage from './pages/staff/StaffLoginPage';
import StaffDashboardPage from './pages/staff/StaffDashboardPage';
import {
  createDepositInList,
  loadDeposits,
  resetDeposits,
  updateDepositStatusInList,
  verifyScheduleInList,
  type CreateDepositInput,
  type UpdateDepositStatusInput,
  type VerifyScheduleInput,
} from './data/store';
import type { Deposit } from './types/minyakku';

function StaffPortalGate({
  deposits,
  onVerifySchedule,
  onUpdateStatus,
  onResetDemo,
}: {
  deposits: Deposit[];
  onVerifySchedule: (id: string, input: VerifyScheduleInput) => void;
  onUpdateStatus: (id: string, input: UpdateDepositStatusInput) => void;
  onResetDemo: () => void;
}) {
  const { user } = useAuth();
  if (user?.role === 'admin') {
    return (
      <StaffDashboardPage
        deposits={deposits}
        onVerifySchedule={onVerifySchedule}
        onUpdateStatus={onUpdateStatus}
        onResetDemo={onResetDemo}
      />
    );
  }
  return <StaffLoginPage />;
}

function AppRoutes() {
  const [deposits, setDeposits] = useState<Deposit[]>(() => loadDeposits());

  const handleCreateDeposit = (input: CreateDepositInput): Deposit => {
    const result = createDepositInList(deposits, input);
    setDeposits(result.deposits);
    return result.created;
  };

  const handleVerifySchedule = (id: string, input: VerifyScheduleInput) => {
    setDeposits((prev) => verifyScheduleInList(prev, id, input));
  };

  const handleUpdateStatus = (id: string, input: UpdateDepositStatusInput) => {
    setDeposits((prev) => updateDepositStatusInList(prev, id, input));
  };

  const handleResetDemo = () => {
    setDeposits(resetDeposits());
  };

  return (
    <Routes>
      <Route element={<PublicShell />}>
        <Route path="/" element={<HomePage deposits={deposits} />} />
        <Route path="/masuk" element={<LoginPage />} />
        <Route path="/katalog" element={<CatalogPage />} />
        <Route path="/dampak" element={<ImpactPage deposits={deposits} />} />
        <Route
          path="/setor"
          element={<PickupPage onCreateDeposit={handleCreateDeposit} />}
        />
        <Route path="/lacak" element={<TrackPage deposits={deposits} />} />
        <Route
          path="/dasbor"
          element={<UserDashboardPage deposits={deposits} />}
        />
      </Route>

      {/* Portal Internal Staf routes (/admin, /internal, and /staf alias) */}
      <Route
        path="/admin"
        element={
          <StaffPortalGate
            deposits={deposits}
            onVerifySchedule={handleVerifySchedule}
            onUpdateStatus={handleUpdateStatus}
            onResetDemo={handleResetDemo}
          />
        }
      />
      <Route
        path="/internal"
        element={
          <StaffPortalGate
            deposits={deposits}
            onVerifySchedule={handleVerifySchedule}
            onUpdateStatus={handleUpdateStatus}
            onResetDemo={handleResetDemo}
          />
        }
      />
      <Route
        path="/staf"
        element={<Navigate to="/admin" replace />}
      />
      <Route
        path="/admin/*"
        element={<Navigate to="/admin" replace />}
      />
      <Route
        path="/internal/*"
        element={<Navigate to="/internal" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
