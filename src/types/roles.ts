
export const Role = {
  Admin: 1,
  Atendente: 2,
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export const ROLE_LABEL: Record<Role, string> = {
  [Role.Admin]: 'Admin',
  [Role.Atendente]: 'Atendente',
};