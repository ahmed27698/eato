import { writable } from 'svelte/store';
export type ToastType = 'success' | 'error' | 'info' | 'warning';
export interface Toast { id: string; message: string; type: ToastType; }

const { subscribe, update } = writable<Toast[]>([]);
function remove(id: string) { update(ts => ts.filter(t => t.id !== id)); }
function add(message: string, type: ToastType = 'info', duration = 3500) {
  const id = Math.random().toString(36).slice(2);
  update(ts => [...ts, { id, message, type }]);
  setTimeout(() => remove(id), duration);
}
export const toast = {
  subscribe, add, remove,
  success: (m: string) => add(m, 'success'),
  error: (m: string) => add(m, 'error'),
  info: (m: string) => add(m, 'info'),
  warning: (m: string) => add(m, 'warning')
};
