import { expect, it, vi } from 'vitest'
vi.mock('server-only', () => ({}))
import { isLoginPage, isWordPress } from '@/lib/checks/read-store'
it('knows a sign-in page from a normal page', () => {
  for (const u of ['https://a.com/wp-login.php?redirect_to=x', 'https://a.com/password', 'https://a.com/customer/account/login/']) expect(isLoginPage(u), u).toBe(true)
  for (const u of ['https://a.com/', 'https://a.com/products/password-safe', 'https://a.com/login-shirts']) expect(isLoginPage(u), u).toBe(false)
})
it('does not take a page that only mentions WooCommerce for a WooCommerce store', () => {
  expect(isWordPress('<p>We work with Shopify and WooCommerce.</p><a href="/platforms/woocommerce/">WooCommerce</a>')).toBe(false)
  expect(isWordPress('<link href="https://a.com/wp-content/plugins/woocommerce/x.css">')).toBe(true)
})
