import { z } from 'zod'
import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { authFetch } from '../auth/api'
import { Button } from '../components/ui/Button'
import { formatMinorUnitsForInput, parseAmount } from '../lib/money'

const currencies = ['NGN', 'USD', 'GBP', 'EUR', 'GHS', 'KES', 'ZAR'] as const
const employmentOptions = [
  { value: 'student', label: 'Student' },
  { value: 'employed_full_time', label: 'Employed full-time' },
  { value: 'employed_part_time', label: 'Employed part-time' },
  { value: 'freelancer', label: 'Freelancer' },
  { value: 'self_employed', label: 'Self-employed or freelance' },
  { value: 'unemployed', label: 'Not currently employed' },
] as const
const employmentValues = ['student', 'employed_full_time', 'employed_part_time', 'freelancer', 'self_employed', 'unemployed'] as const
const incomeRanges = [
  { value: 'under_50k', label: 'Under ₦50,000 a month' },
  { value: '50k_150k', label: '₦50,000–₦150,000 a month' },
  { value: '150k_400k', label: '₦150,000–₦400,000 a month' },
  { value: '400k_1m', label: '₦400,000–₦1,000,000 a month' },
  { value: 'over_1m', label: 'Over ₦1,000,000 a month' },
  { value: 'prefer_not', label: 'I’d rather not say' },
] as const
const incomeRangeValues = ['under_50k', '50k_150k', '150k_400k', '400k_1m', 'over_1m', 'prefer_not'] as const
const payFrequencies = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'irregular', label: 'It varies' },
] as const
const payFrequencyValues = ['weekly', 'monthly', 'irregular'] as const
const goalOptions = [
  { value: 'save', label: 'Save for something' },
  { value: 'budget_better', label: 'Make a better budget' },
  { value: 'clear_debt', label: 'Pay down debt' },
  { value: 'track_only', label: 'Understand where my money goes' },
] as const
const goalValues = ['save', 'budget_better', 'clear_debt', 'track_only'] as const
const accountTypes = [
  { value: 'cash', label: 'Cash' },
  { value: 'bank', label: 'Bank account' },
  { value: 'wallet', label: 'Wallet or mobile money' },
] as const
const accountTypeValues = ['cash', 'bank', 'wallet'] as const
const countryNames: Record<string, string> = {
  NG: 'Nigeria',
  GH: 'Ghana',
  KE: 'Kenya',
  ZA: 'South Africa',
  GB: 'United Kingdom',
  US: 'United States',
  CA: 'Canada',
  DE: 'Germany',
  FR: 'France',
  NL: 'Netherlands',
  AE: 'United Arab Emirates',
}

type OnboardingData = {
  step: number
  completed: boolean
  profile: {
    first_name: string
    age_band: string
    country: string
    employment_statuses: string[]
    base_currency: string
    income_range: string
    pay_frequency: string
    primary_goal: string
  }
  account: {
    name: string
    type: string
    currency: string
    opening_balance_minor: number
  } | null
  allowed_age_bands: string[]
  allowed_countries: string[]
  age_policy_message: string
}

const stepTitles = ['About you', 'Your situation', 'Your money', 'Your first goal']

function stepOneSchema(ageBands: string[], countries: string[]) {
  return z.object({
    first_name: z.string().trim().min(1, 'Enter your first name.').max(80, 'Use 80 characters or fewer.'),
    age_band: z.string().refine((value) => ageBands.includes(value), 'Choose an available age range.'),
    country: z.string().refine((value) => countries.includes(value), 'Choose your country.'),
  })
}

const stepTwoSchema = z.object({
  employment_statuses: z.array(z.enum(employmentValues)).min(1, 'Choose at least one option.'),
}).superRefine(({ employment_statuses }, context) => {
  if (employment_statuses.includes('employed_full_time') && employment_statuses.includes('unemployed')) {
    context.addIssue({
      code: 'custom',
      path: ['employment_statuses'],
      message: 'Choose full-time work or not currently employed, not both.',
    })
  }
})

const stepThreeSchema = z.object({
  base_currency: z.enum(currencies),
  income_range: z.enum(incomeRangeValues),
  pay_frequency: z.enum(payFrequencyValues),
})

const stepFourSchema = z.object({
  primary_goal: z.enum(goalValues),
  account_name: z.string().trim().min(1, 'Give your account a name.').max(80, 'Use 80 characters or fewer.'),
  account_type: z.enum(accountTypeValues),
  account_currency: z.enum(currencies),
  opening_balance: z.string().trim().min(1, 'Enter an opening balance.').refine((value) => {
    try {
      parseAmount(value)
      return true
    } catch {
      return false
    }
  }, 'Enter an amount with up to two decimal places.'),
})

function errorsFrom(issues: { path: PropertyKey[]; message: string }[]) {
  return issues.reduce<Record<string, string>>((errors, issue) => {
    const field = String(issue.path[0])
    if (field && !errors[field]) errors[field] = issue.message
    return errors
  }, {})
}

export function Onboarding() {
  const { accessToken, refreshAccessToken, refreshUser } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [loadFailed, setLoadFailed] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [completed, setCompleted] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [firstAccountName, setFirstAccountName] = useState('')
  const [allowedAgeBands, setAllowedAgeBands] = useState<string[]>([])
  const [allowedCountries, setAllowedCountries] = useState<string[]>([])
  const [agePolicyMessage, setAgePolicyMessage] = useState('')
  const [name, setName] = useState('')
  const [ageBand, setAgeBand] = useState('')
  const [country, setCountry] = useState('NG')
  const [employmentStatuses, setEmploymentStatuses] = useState<string[]>([])
  const [currency, setCurrency] = useState('NGN')
  const [incomeRange, setIncomeRange] = useState('')
  const [payFrequency, setPayFrequency] = useState('')
  const [goal, setGoal] = useState('')
  const [accountName, setAccountName] = useState('My first account')
  const [accountType, setAccountType] = useState('cash')
  const [accountCurrency, setAccountCurrency] = useState('NGN')
  const [openingBalance, setOpeningBalance] = useState('0')

  const loadOnboarding = useCallback(async () => {
    if (!accessToken) return
    setLoading(true)
    setLoadFailed(false)
    setError('')
    try {
      const data = await authFetch<OnboardingData>(
        '/onboarding/',
        accessToken,
        {},
        refreshAccessToken,
      )
      setStep(data.step)
      setAllowedAgeBands(data.allowed_age_bands)
      setAllowedCountries(data.allowed_countries)
      setAgePolicyMessage(data.age_policy_message)
      setFirstName(data.profile.first_name)
      setName(data.profile.first_name)
      setAgeBand(data.profile.age_band)
      setCountry(data.profile.country || 'NG')
      setEmploymentStatuses(data.profile.employment_statuses)
      setCurrency(data.profile.base_currency || 'NGN')
      setIncomeRange(data.profile.income_range)
      setPayFrequency(data.profile.pay_frequency)
      setGoal(data.profile.primary_goal)
      if (data.account) {
        setAccountName(data.account.name)
        setAccountType(data.account.type)
        setAccountCurrency(data.account.currency)
        setOpeningBalance(formatMinorUnitsForInput(data.account.opening_balance_minor))
      } else {
        setAccountCurrency(data.profile.base_currency || 'NGN')
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'We could not load your saved setup.')
      setLoadFailed(true)
    } finally {
      setLoading(false)
    }
  }, [accessToken, refreshAccessToken])

  useEffect(() => {
    const timer = window.setTimeout(() => void loadOnboarding(), 0)
    return () => window.clearTimeout(timer)
  }, [loadOnboarding])

  useEffect(() => {
    document.documentElement.dataset.theme = localStorage.getItem('viara-theme') || 'light'
  }, [])

  function clearFieldError(field: string) {
    setFieldErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function toggleEmployment(value: string) {
    setEmploymentStatuses((current) => {
      if (current.includes(value)) return current.filter((item) => item !== value)
      if (value === 'employed_full_time') return [...current.filter((item) => item !== 'unemployed'), value]
      if (value === 'unemployed') return [...current.filter((item) => item !== 'employed_full_time'), value]
      return [...current, value]
    })
    clearFieldError('employment_statuses')
  }

  async function saveStep(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setFieldErrors({})
    let payload: Record<string, unknown>

    if (step === 1) {
      const result = stepOneSchema(allowedAgeBands, allowedCountries).safeParse({
        first_name: name,
        age_band: ageBand,
        country,
      })
      if (!result.success) {
        setFieldErrors(errorsFrom(result.error.issues))
        return
      }
      payload = result.data
    } else if (step === 2) {
      const result = stepTwoSchema.safeParse({ employment_statuses: employmentStatuses })
      if (!result.success) {
        setFieldErrors(errorsFrom(result.error.issues))
        return
      }
      payload = result.data
    } else if (step === 3) {
      const result = stepThreeSchema.safeParse({
        base_currency: currency,
        income_range: incomeRange,
        pay_frequency: payFrequency,
      })
      if (!result.success) {
        setFieldErrors(errorsFrom(result.error.issues))
        return
      }
      payload = result.data
    } else {
      const result = stepFourSchema.safeParse({
        primary_goal: goal,
        account_name: accountName,
        account_type: accountType,
        account_currency: accountCurrency,
        opening_balance: openingBalance,
      })
      if (!result.success) {
        setFieldErrors(errorsFrom(result.error.issues))
        return
      }
      const { opening_balance, ...accountDetails } = result.data
      payload = { ...accountDetails, opening_balance_minor: parseAmount(opening_balance) }
    }

    setSaving(true)
    try {
      const data = await authFetch<OnboardingData>(
        '/onboarding/',
        accessToken,
        { method: 'PUT', body: JSON.stringify({ step, ...payload }) },
        refreshAccessToken,
      )
      if (step === 4) {
        setFirstName(name)
        setFirstAccountName(accountName)
        setCompleted(true)
        return
      }
      setStep(data.step)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'We could not save your answers. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  async function goToDashboard() {
    setSaving(true)
    setError('')
    const refreshedUser = await refreshUser()
    if (!refreshedUser) {
      setError('Your setup is saved, but we could not open your dashboard. Please try again.')
      setSaving(false)
      return
    }
    navigate('/dashboard', { replace: true })
  }

  if (completed) {
    return (
      <main className="auth-page">
        <section className="auth-card" aria-live="polite">
          <a className="auth-brand" href="/">Viara Finance</a>
          <div className="auth-heading">
            <span className="auth-eyebrow success-state" role="status">✓ Setup complete</span>
            <h1>You’re all set{firstName ? `, ${firstName}` : ''}.</h1>
            <p>{firstAccountName} is ready. You can start adding your money whenever you like.</p>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <Button className="auth-submit primary-button" type="button" disabled={saving} onClick={() => void goToDashboard()}>
            {saving ? 'Opening your dashboard…' : 'Go to your dashboard'}
          </Button>
        </section>
      </main>
    )
  }

  if (loading || loadFailed) {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <a className="auth-brand" href="/">Viara Finance</a>
          {loading ? (
            <p role="status">Loading your saved setup…</p>
          ) : (
            <>
              <p className="form-error" role="alert">{error}</p>
              <Button className="auth-submit primary-button" type="button" onClick={() => void loadOnboarding()}>
                Try again
              </Button>
            </>
          )}
        </section>
      </main>
    )
  }

  const fieldError = (field: string) => fieldErrors[field]
  const errorId = (field: string) => fieldError(field) ? `${field}-error` : undefined

  return (
    <main className="auth-page onboarding-page">
      <section className="auth-card onboarding-card" aria-labelledby="onboarding-title">
        <a className="auth-brand" href="/">Viara Finance</a>
        <div
          className="onboarding-progress"
          role="progressbar"
          aria-label="Onboarding progress"
          aria-valuemin={1}
          aria-valuemax={4}
          aria-valuenow={step}
        >
          <span style={{ width: `${step * 25}%` }} />
        </div>
        <div className="auth-heading">
          <span className="auth-eyebrow">Step {step} of 4</span>
          <h1 id="onboarding-title">{stepTitles[step - 1]}</h1>
          <p>Let’s make Viara feel like yours. You can change these details later.</p>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}

        <form className="auth-form onboarding-form" onSubmit={(event) => void saveStep(event)} noValidate>
          {step === 1 && (
            <>
              <label>
                First name
                <input
                  type="text"
                  autoComplete="given-name"
                  value={name}
                  onChange={(event) => { setName(event.target.value); clearFieldError('first_name') }}
                  aria-invalid={Boolean(fieldError('first_name'))}
                  aria-describedby={errorId('first_name')}
                  required
                />
              </label>
              {fieldError('first_name') && <p id="first_name-error" className="field-error" role="alert">{fieldError('first_name')}</p>}

              <label>
                Your age range
                <select
                  value={ageBand}
                  onChange={(event) => { setAgeBand(event.target.value); clearFieldError('age_band') }}
                  aria-invalid={Boolean(fieldError('age_band'))}
                  aria-describedby={errorId('age_band')}
                  required
                >
                  <option value="" disabled>Choose your age range</option>
                  {allowedAgeBands.map((band) => <option key={band} value={band}>{band}</option>)}
                </select>
              </label>
              {fieldError('age_band') && <p id="age_band-error" className="field-error" role="alert">{fieldError('age_band')}</p>}
              {agePolicyMessage && <p className="onboarding-note">{agePolicyMessage}</p>}

              <label>
                Country
                <select
                  value={country}
                  onChange={(event) => { setCountry(event.target.value); clearFieldError('country') }}
                  aria-invalid={Boolean(fieldError('country'))}
                  aria-describedby={errorId('country')}
                  required
                >
                  <option value="" disabled>Choose your country</option>
                  {allowedCountries.map((value) => (
                    <option key={value} value={value}>{countryNames[value] || value}</option>
                  ))}
                </select>
              </label>
              {fieldError('country') && <p id="country-error" className="field-error" role="alert">{fieldError('country')}</p>}
            </>
          )}

          {step === 2 && (
            <fieldset className="onboarding-options" aria-describedby={errorId('employment_statuses')}>
              <legend>Which of these describe you?</legend>
              <p className="onboarding-hint">Choose all that apply.</p>
              {employmentOptions.map(({ value, label }) => (
                <label className="onboarding-option" key={value}>
                  <input
                    type="checkbox"
                    checked={employmentStatuses.includes(value)}
                    onChange={() => toggleEmployment(value)}
                  />
                  <span>{label}</span>
                </label>
              ))}
              {fieldError('employment_statuses') && (
                <p id="employment_statuses-error" className="field-error" role="alert">
                  {fieldError('employment_statuses')}
                </p>
              )}
            </fieldset>
          )}

          {step === 3 && (
            <>
              <label>
                Main currency
                <select
                  value={currency}
                  onChange={(event) => {
                    setCurrency(event.target.value)
                    setAccountCurrency(event.target.value)
                    clearFieldError('base_currency')
                  }}
                  aria-invalid={Boolean(fieldError('base_currency'))}
                  aria-describedby={errorId('base_currency')}
                  required
                >
                  {currencies.map((code) => <option key={code} value={code}>{code}</option>)}
                </select>
              </label>
              {fieldError('base_currency') && <p id="base_currency-error" className="field-error" role="alert">{fieldError('base_currency')}</p>}

              <label>
                About how much comes in each month?
                <select
                  value={incomeRange}
                  onChange={(event) => { setIncomeRange(event.target.value); clearFieldError('income_range') }}
                  aria-invalid={Boolean(fieldError('income_range'))}
                  aria-describedby={errorId('income_range')}
                  required
                >
                  <option value="" disabled>Choose an income range</option>
                  {incomeRanges.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              {fieldError('income_range') && <p id="income_range-error" className="field-error" role="alert">{fieldError('income_range')}</p>}

              <label>
                How often does money come in?
                <select
                  value={payFrequency}
                  onChange={(event) => { setPayFrequency(event.target.value); clearFieldError('pay_frequency') }}
                  aria-invalid={Boolean(fieldError('pay_frequency'))}
                  aria-describedby={errorId('pay_frequency')}
                  required
                >
                  <option value="" disabled>Choose a pay frequency</option>
                  {payFrequencies.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              {fieldError('pay_frequency') && <p id="pay_frequency-error" className="field-error" role="alert">{fieldError('pay_frequency')}</p>}
            </>
          )}

          {step === 4 && (
            <>
              <label>
                What would you like to do first?
                <select
                  value={goal}
                  onChange={(event) => { setGoal(event.target.value); clearFieldError('primary_goal') }}
                  aria-invalid={Boolean(fieldError('primary_goal'))}
                  aria-describedby={errorId('primary_goal')}
                  required
                >
                  <option value="" disabled>Choose your first goal</option>
                  {goalOptions.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              {fieldError('primary_goal') && <p id="primary_goal-error" className="field-error" role="alert">{fieldError('primary_goal')}</p>}

              <label>
                Give your first account a name
                <input
                  type="text"
                  value={accountName}
                  onChange={(event) => { setAccountName(event.target.value); clearFieldError('account_name') }}
                  aria-invalid={Boolean(fieldError('account_name'))}
                  aria-describedby={errorId('account_name')}
                  required
                />
              </label>
              {fieldError('account_name') && <p id="account_name-error" className="field-error" role="alert">{fieldError('account_name')}</p>}

              <label>
                Account type
                <select
                  value={accountType}
                  onChange={(event) => { setAccountType(event.target.value); clearFieldError('account_type') }}
                  aria-invalid={Boolean(fieldError('account_type'))}
                  aria-describedby={errorId('account_type')}
                  required
                >
                  {accountTypes.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              {fieldError('account_type') && <p id="account_type-error" className="field-error" role="alert">{fieldError('account_type')}</p>}

              <label>
                Account currency
                <select
                  value={accountCurrency}
                  onChange={(event) => { setAccountCurrency(event.target.value); clearFieldError('account_currency') }}
                  aria-invalid={Boolean(fieldError('account_currency'))}
                  aria-describedby={errorId('account_currency')}
                  required
                >
                  {currencies.map((code) => <option key={code} value={code}>{code}</option>)}
                </select>
              </label>
              {fieldError('account_currency') && <p id="account_currency-error" className="field-error" role="alert">{fieldError('account_currency')}</p>}

              <label>
                Opening balance ({accountCurrency})
                <input
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="0.00"
                  value={openingBalance}
                  onChange={(event) => { setOpeningBalance(event.target.value); clearFieldError('opening_balance') }}
                  aria-invalid={Boolean(fieldError('opening_balance'))}
                  aria-describedby={errorId('opening_balance')}
                  required
                />
              </label>
              {fieldError('opening_balance') && <p id="opening_balance-error" className="field-error" role="alert">{fieldError('opening_balance')}</p>}
              <p className="onboarding-hint">Enter a number like 1250.75. You can start with zero.</p>
            </>
          )}

          <div className="onboarding-actions">
            {step > 1 && (
              <Button
                className="onboarding-back secondary-button"
                type="button"
                variant="secondary"
                disabled={saving}
                onClick={() => { setStep((current) => current - 1); setError(''); setFieldErrors({}) }}
              >
                Back
              </Button>
            )}
            <Button className="auth-submit primary-button" type="submit" disabled={saving}>
              {saving ? 'Saving…' : step === 4 ? 'Finish setup' : 'Save and continue'}
            </Button>
          </div>
        </form>
      </section>
    </main>
  )
}
