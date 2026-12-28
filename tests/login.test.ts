import { expect, it, vi } from 'vitest'
vi.mock('server-only', () => ({}))
import { isLoginPage } from '@/lib/checks/read-store'
it('knows a sign-in page from a normal page', () => {
  for (const u of ['https://a.com/wp-login.php?redirect_to=x', 'https://a.com/password', 'https://a.com/customer/account/login/']) expect(isLoginPage(u), u).toBe(true)
  for (const u of ['https://a.com/', 'https://a.com/products/password-safe', 'https://a.com/login-shirts']) expect(isLoginPage(u), u).toBe(false)
})
