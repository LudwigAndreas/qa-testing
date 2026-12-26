import { test, expect } from '../../fixtures/api';
import type { Role } from '../../fixtures/auth';

const path = '/api/admin/report'; // example: replace
const cases: { role: Role; status: number }[] = [
  { role: 'admin', status: 200 },
  { role: 'viewer', status: 403 },
];

test.describe('role access', () => {
  test.skip(true, 'Example: set a real endpoint, then remove this line');

  for (const c of cases) {
    test(`PROJ-T000 ${c.role} gets ${c.status}`, async ({ apiAs }) => {
      const api = await apiAs(c.role);
      const response = await api.get(path);
      expect(response.status()).toBe(c.status);
    });
  }
});
