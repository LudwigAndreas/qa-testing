import { test as setup } from '@playwright/test';

setup('log in', async () => {
  setup.skip(true, 'Implement your login, then save page.context().storageState() to .auth/<role>.json');
});
