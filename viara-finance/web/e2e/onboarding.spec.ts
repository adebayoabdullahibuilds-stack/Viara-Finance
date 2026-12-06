import { expect, test } from '@playwright/test'

test('a new visitor registers, resumes onboarding, and reaches an empty dashboard', async ({ page }) => {
  const email = `ada${Date.now()}@example.com`

  await page.goto('/')
  await page.getByRole('heading', { name: 'Understand your money. Feel more in control.' }).waitFor()
  await page.getByRole('link', { name: 'Get started' }).first().click()
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill('StrongPass123!')
  await page.getByRole('button', { name: 'Create account' }).click()

  await expect(page.getByText('Step 1 of 4')).toBeVisible()
  await page.getByLabel('First name').fill('Ada')
  await page.getByLabel('Your age range').selectOption('18-24')
  await page.getByLabel('Country').selectOption('NG')
  await page.getByRole('button', { name: 'Save and continue' }).click()

  await expect(page.getByText('Step 2 of 4')).toBeVisible()
  await page.getByRole('checkbox', { name: 'Employed full-time' }).check()
  await page.getByRole('checkbox', { name: 'Not currently employed' }).check()
  await expect(page.getByRole('checkbox', { name: 'Employed full-time' })).not.toBeChecked()
  await page.getByRole('checkbox', { name: 'Not currently employed' }).uncheck()
  await page.getByRole('checkbox', { name: 'Student' }).check()
  await page.getByRole('checkbox', { name: 'Freelancer' }).check()
  await page.getByRole('button', { name: 'Save and continue' }).click()

  await expect(page.getByText('Step 3 of 4')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Step 3 of 4')).toBeVisible()
  await page.getByRole('button', { name: 'Back' }).click()
  await expect(page.getByRole('checkbox', { name: 'Student' })).toBeChecked()
  await expect(page.getByRole('checkbox', { name: 'Freelancer' })).toBeChecked()
  await page.getByRole('button', { name: 'Save and continue' }).click()

  await expect(page.getByText('Step 3 of 4')).toBeVisible()
  await page.getByLabel('Main currency').selectOption('NGN')
  await page.getByLabel('About how much comes in each month?').selectOption('50k_150k')
  await page.getByLabel('How often does money come in?').selectOption('monthly')
  await page.getByRole('button', { name: 'Save and continue' }).click()

  await expect(page.getByText('Step 4 of 4')).toBeVisible()
  await page.getByLabel('What would you like to do first?').selectOption('save')
  await page.getByLabel('Give your first account a name').fill('Everyday wallet')
  await page.getByLabel('Account type').selectOption('wallet')
  await page.getByLabel('Account currency').selectOption('GBP')
  await page.getByLabel('Opening balance (GBP)').fill('1250.75')
  await page.getByRole('button', { name: 'Finish setup' }).click()

  await expect(page.getByRole('heading', { name: 'You’re all set, Ada.' })).toBeVisible()
  await page.getByRole('button', { name: 'Go to your dashboard' }).click()
  await expect(page.getByRole('heading', { name: 'Good to see you, Ada.' })).toBeVisible()
  await expect(page.getByText('Your dashboard is ready')).toBeVisible()
})
