import React from 'react';
import { STATUS_META } from '../lib/format';
import type { DepositStatus } from '../types/minyakku';

export function BrandMark({
  size = 34,
  light = false,
}: {
  size?: number;
  light?: boolean;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[45%_45%_45%_12%] ${
        light ? 'bg-mk-cream' : 'bg-mk-forest'
      }`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.46)}
        height={Math.round(size * 0.46)}
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M12 2.7s6 6.6 6 11.3a6 6 0 1 1-12 0c0-4.7 6-11.3 6-11.3Z"
          stroke={light ? '#173F32' : '#E7B84B'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function StatusTag({ status }: { status: DepositStatus }) {
  const meta = STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wide ${meta.bgCls} ${meta.textCls} ${meta.borderCls}`}
    >
      {meta.label}
    </span>
  );
}
