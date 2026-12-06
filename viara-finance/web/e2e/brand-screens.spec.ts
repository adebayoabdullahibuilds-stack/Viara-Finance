import { expect, test, type Page } from '@playwright/test'

const profile = (onboardingCompleted: boolean) => ({
  id: 'visual-user',
  email: 'ada@example.com',
  profile: {
    first_name: 'Ada',
    age_band: '18-24',
    country: 'NG',
    employment_statuses: ['student'],
    income_range: '50k_150k',
    pay_frequency: 'monthly',
    base_currency: 'NGN',
    primary_goal: 'save',
    onboarding_step: onboardingCompleted ? 4 : 1,
    onboarding_completed: onboardingCompleted,
    theme: 'light',
  },
})

async function mockAuth(page: Page, onboardingCompleted: boolean) {
  await page.route('**/api/v1/auth/refresh/', (route) =>
    route.fulfill({ json: { access: 'visual-token' }, status: 200 }),
  )
  await page.route('**/api/v1/auth/me/', (route) =>
    route.fulfill({ json: { user: profile(onboardingCompleted) }, status: 200 }),
  )
  await page.route('**/api/v1/onboarding/', (route) =>
    route.fulfill({
      json: {
        step: 1,
        completed: false,
        profile: {
          first_name: '',
          age_band: '',
          country: '',
          employment_statuses: [],
          base_currency: 'NGN',
          income_range: '',
          pay_frequency: '',
          primary_goal: '',
        },
        account: null,
        allowed_age_bands: ['18-24', '25-30'],
        allowed_countries: ['NG', 'GH', 'KE'],
        age_policy_message: '',
      },
      status: 200,
    }),
  )
}

async function setTheme(page: Page, theme: 'light' | 'dark') {
  await page.addInitScript((value) => {
    document.documentElement.dataset.theme = value
  }, theme)
}

for (const width of [360, 1280]) {
  for (const theme of ['light', 'dark'] as const) {
    test(`brand landing, login, and chat at ${width}px ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await setTheme(page, theme)

      await page.goto('/')
      await expect(page.getByRole('heading', { name: 'Understand your money. Feel more in control.' })).toBeVisible()
      await page.screenshot({ path: `test-results/brand/landing-${theme}-${width}.png`, fullPage: true })

      await page.locator('#viara-assistant').scrollIntoViewIfNeeded()
      await expect(page.getByText('Example conversation', { exact: true })).toBeVisible()
      await page.screenshot({ path: `test-results/brand/chat-${theme}-${width}.png`, fullPage: false })

      await page.goto('/login')
      await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible()
      await page.screenshot({ path: `test-results/brand/login-${theme}-${width}.png`, fullPage: true })
    })

    test(`brand onboarding and dashboard at ${width}px ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await setTheme(page, theme)
      await mockAuth(page, false)

      await page.goto('/onboarding')
      await expect(page.getByText('Step 1 of 4')).toBeVisible()
      await page.screenshot({ path: `test-results/brand/onboarding-step1-${theme}-${width}.png`, fullPage: true })

      await mockAuth(page, true)
      await page.goto('/dashboard')
      await expect(page.getByRole('heading', { name: 'Good to see you, Ada.' })).toBeVisible()
      await page.screenshot({ path: `test-results/brand/dashboard-${theme}-${width}.png`, fullPage: true })
    })
  }
}
