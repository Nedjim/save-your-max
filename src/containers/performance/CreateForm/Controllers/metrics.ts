import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import type { PerformanceMetric } from './types';

export const METRIC_CONFIG: Record<
  PerformanceMetric,
  {
    label: string;
    placeholder: string;
    icon: ComponentProps<typeof Ionicons>['name'];
  }
> = {
  weight: {
    label: 'Poids (kg)',
    placeholder: 'Ex. 34',
    icon: 'barbell-outline',
  },
  reps: { label: 'Répétitions', placeholder: 'Ex. 10', icon: 'repeat-outline' },
  duration: { label: 'Durée', placeholder: '00:00', icon: 'time-outline' },
  distance: {
    label: 'Distance (m)',
    placeholder: 'Ex. 250',
    icon: 'location-outline',
  },
};

export const METRIC_ORDER: PerformanceMetric[] = [
  'weight',
  'duration',
  'reps',
  'distance',
];

export const orderMetrics = (metrics: PerformanceMetric[]) =>
  METRIC_ORDER.filter((metric) => metrics.includes(metric));

export const toNumber = (value: unknown) => {
  if (value == null || value === '') return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
};

export const formatDuration = (value?: number) => {
  if (value == null) return '00:00';
  const total = Math.max(0, Math.floor(value));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
};

export const formatDurationLabel = (value: number) => {
  const total = Math.max(0, Math.floor(value));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h && `${h} h`, m && `${m} min`, (s || (!h && !m)) && `${s} s`]
    .filter(Boolean)
    .join(' ');
};
