import { expect, test } from '@playwright/test'

test('new user completes onboarding and resumes after a reload', async ({ page }) => {
  const email = `ada${Date.now()}@example.com`

  await page.goto('/register')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill('StrongPass123!')
  await page.getByRole('button', { name: 'Create account' }).click()

  await expect(page.getByText('Step 1 of 4')).toBeVisible()
  await page.getByLabel('First name').fill('Ada')
  await page.getByLabel('Age band').selectOption('18-24')
  await page.getByLabel('Country').selectOption('NG')
  await page.getByRole('button', { name: 'Save & continue' }).click()

  await expect(page.getByText('Step 2 of 4')).toBeVisible()
  await page.getByRole('button', { name: 'Student' }).click()
  console.log('cookies-before-reload', await page.context().cookies())
  await page.reload()
  await expect(page.getByText('Step 2 of 4')).toBeVisible()
  await page.getByRole('button', { name: 'Freelancer' }).click()
  await page.getByRole('button', { name: 'Save & continue' }).click()

  await expect(page.getByText('Step 3 of 4')).toBeVisible()
  await page.getByLabel('Base currency').selectOption('NGN')
  await page.getByLabel('Income range').selectOption('50k_150k')
  await page.getByLabel('Pay frequency').selectOption('monthly')
  await page.getByRole('button', { name: 'Save & continue' }).click()

  await expect(page.getByText('Step 4 of 4')).toBeVisible()
  await page.getByLabel('What do you want to do first?').selectOption('save')
  await page.getByLabel('Account name').fill('Everyday bank')
  await page.getByLabel('Account type').selectOption('bank')
  await page.getByLabel('Opening balance (minor units)').fill('125000')
  await page.getByRole('button', { name: 'Finish setup' }).click()

  await expect(page.getByRole('heading', { name: 'Good to see you, Ada.' })).toBeVisible()
  await expect(page.getByText('Your dashboard is ready')).toBeVisible()
})
