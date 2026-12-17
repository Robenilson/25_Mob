export const ROLE_OPTIONS = [
  {
    value: 'passenger',
    label: 'Passageiro',
    emoji: '🙋',
    sub: 'Quero pedir corridas',
  },
  {
    value: 'driver',
    label: 'Motorista',
    emoji: '🚗',
    sub: 'Quero fazer corridas',
  },
] as const;

export type RoleValue = (typeof ROLE_OPTIONS)[number]['value'];
// equivale a: 'passenger' | 'driver'

export type UserRole = RoleValue | null;
