export type Role = 'admin' | 'viewer';

// Temporary: reads tokens from env. Replace with a real login for your provider.
export function tokenFor(role: Role): string {
  const name = `TOKEN_${role.toUpperCase()}`;
  const token = process.env[name];
  if (!token) throw new Error(`${name} is not set`);
  return token;
}
