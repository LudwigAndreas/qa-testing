import { test as base, type APIRequestContext } from '@playwright/test';
import { tokenFor, type Role } from './auth';

type ApiFixtures = { apiAs: (role: Role) => Promise<APIRequestContext> };

export const test = base.extend<ApiFixtures>({
  apiAs: async ({ playwright, baseURL }, use) => {
    const contexts: APIRequestContext[] = [];
    await use(async (role) => {
      const context = await playwright.request.newContext({
        baseURL,
        extraHTTPHeaders: { Authorization: `Bearer ${tokenFor(role)}` },
      });
      contexts.push(context);
      return context;
    });
    await Promise.all(contexts.map((c) => c.dispose()));
  },
});

export { expect } from '@playwright/test';
