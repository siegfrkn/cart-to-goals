import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

export function calculateProgress(current: number, target: number): number {
  if (target === 0) return 0;
  return Math.min((current / target) * 100, 100);
}

export const goalColors: Record<string, string> = {
  emergency: '#ef4444',
  education: '#3b82f6',
  vacation: '#f59e0b',
  home: '#8b5cf6',
  retirement: '#06b6d4',
};

export const goalIcons: Record<string, string> = {
  emergency: 'shield',
  education: 'graduation-cap',
  vacation: 'plane',
  home: 'home',
  retirement: 'trending-up',
};
