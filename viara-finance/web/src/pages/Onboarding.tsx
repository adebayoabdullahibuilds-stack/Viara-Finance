import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../auth/AuthContext'
import { authFetch, type OnboardingResponse } from '../auth/api'

const step1Schema = z.object({
  first_name: z.string().trim().min(1, 'Enter your first name'),
  age_band: z.enum(['16-17', '18-24', '25-30', '31+']),
  country: z.enum(['NG', 'GH', 'KE', 'ZA', 'GB', 'US', 'CA', 'DE', 'FR', 'NL', 'AE']),
})

const employmentStatuses = [
  ['student', 'Student'],
  ['employed_full_time', 'Employed full-time'],
  ['employed_part_time', 'Employed part-time'],
  ['freelancer', 'Freelancer'],
  ['self_employed', 'Self-employed'],
  ['unemployed', 'Unemployed'],
] as const

export function Onboarding() {
  const { accessToken, refreshUser, refreshAccessToken, user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [firstName, setFirstName] = useState('')
  const [ageBand, setAgeBand] = useState('')
  const [country, setCountry] = useState('NG')
  const [employment, setEmployment] = useState<string[]>([])
  const [currency, setCurrency] = useState('NGN')
  const [incomeRange, setIncomeRange] = useState('')
  const [payFrequency, setPayFrequency] = useState('')
  const [goal, setGoal] = useState('')
  const [accountName, setAccountName] = useState('')
  const [accountType, setAccountType] = useState('cash')
  const [openingBalance, setOpeningBalance] = useState('0')

  useEffect(() => {
    if (!accessToken) return
    authFetch<OnboardingResponse>('/onboarding/', accessToken, {}, refreshAccessToken)
      .then((data) => {
        setStep(data.step)
        setFirstName(data.profile.first_name)
        setAgeBand(data.profile.age_band)
        setCountry(data.profile.country || 'NG')
        setEmployment(data.profile.employment_statuses)
        setCurrency(data.profile.base_currency || 'NGN')
        setIncomeRange(data.profile.income_range)
        setPayFrequency(data.profile.pay_frequency)
        setGoal(data.profile.primary_goal)
        setAccountName(data.account?.name ?? '')
        setAccountType(data.account?.type ?? 'cash')
        setOpeningBalance(String(data.account?.opening_balance_minor ?? 0))
      })
      .catch((reason) => setError(reason instanceof Error ? reason.message : 'Could not load onboarding'))
      .finally(() => setLoading(false))
  }, [accessToken])

  useEffect(() => {
    const theme = user?.profile.theme ?? 'light'
    document.documentElement.dataset.theme = theme
  }, [user])

  const toggleEmployment = (value: string) => {
    setEmployment((current) => {
      if (current.includes(value)) return current.filter((item) => item !== value)
      if (value === 'employed_full_time') {
        return [...current.filter((item) => item !== 'unemployed'), value]
      }
      if (value === 'unemployed') {
        return [...current.filter((item) => item !== 'employed_full_time'), value]
      }
      return [...current, value]
    })
  }

  const saveStep = async () => {
    setError('')
    let payload: Record<string, unknown>
    try {
      if (step === 1) {
        payload = step1Schema.parse({ first_name: firstName, age_band: ageBand, country })
      } else if (step === 2) {
        if (employment.length === 0) throw new Error('Choose at least one option.')
        if (employment.includes('employed_full_time') && employment.includes('unemployed')) {
          throw new Error('Full-time work and unemployed cannot both be selected.')
        }
        payload = { employment_statuses: employment }
      } else if (step === 3) {
        if (!currency || !incomeRange || !payFrequency) throw new Error('Complete every field.')
        payload = { base_currency: currency, income_range: incomeRange, pay_frequency: payFrequency }
      } else {
        const balance = Number(openingBalance)
        if (!goal || !accountName.trim() || !Number.isInteger(balance) || balance < 0) {
          throw new Error('Choose a goal and name your account.')
        }
        payload = {
          primary_goal: goal,
          account_name: accountName,
          account_type: accountType,
          opening_balance_minor: balance,
        }
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Check this step.')
      return
    }

    setSaving(true)
    try {
      const data = await authFetch<OnboardingResponse>(
        '/onboarding/',
        accessToken,
        {
          method: 'PUT',
          body: JSON.stringify({ step, ...payload }),
        },
        refreshAccessToken,
      )
      if (step === 4) {
        await refreshUser()
        navigate('/', { replace: true })
        return
      }
      setStep(Math.min(step + 1, 4))
      setLoading(false)
      void data
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not save this step.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <main className="page-state">Loading your setup...</main>

  return (
    <main className="onboarding-page">
      <section className="onboarding-card">
        <div className="onboarding-header">
          <div className="brand-mark">V</div>
          <span>Step {step} of 4</span>
        </div>
        <div className="progress-track"><div style={{ width: `${step * 25}%` }} /></div>

        {step === 1 && (
          <div className="step-content">
            <h1>About you</h1>
            <p className="muted">A few details help shape your money view.</p>
            <label>First name
              <input value={firstName} onChange={(event) => setFirstName(event.target.value)} />
            </label>
            <label>Age band
              <select value={ageBand} onChange={(event) => setAgeBand(event.target.value)}>
                <option value="">Choose one</option>
                <option>16-17</option><option>18-24</option><option>25-30</option><option>31+</option>
              </select>
            </label>
            <label>Country
              <select value={country} onChange={(event) => setCountry(event.target.value)}>
                <option value="NG">Nigeria</option><option value="GH">Ghana</option>
                <option value="KE">Kenya</option><option value="ZA">South Africa</option>
                <option value="GB">United Kingdom</option><option value="US">United States</option>
              </select>
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="step-content">
            <h1>Your situation</h1>
            <p className="muted">Choose all that fit. You can change these later.</p>
            <div className="choice-grid">
              {employmentStatuses.map(([value, label]) => (
                <button
                  type="button"
                  key={value}
                  className={employment.includes(value) ? 'choice active' : 'choice'}
                  onClick={() => toggleEmployment(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="step-content">
            <h1>Your money</h1>
            <p className="muted">Set the defaults for balances and insights.</p>
            <label>Base currency
              <select value={currency} onChange={(event) => setCurrency(event.target.value)}>
                {['NGN', 'USD', 'GBP', 'EUR', 'GHS', 'KES', 'ZAR'].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
            <label>Income range
              <select value={incomeRange} onChange={(event) => setIncomeRange(event.target.value)}>
                <option value="">Choose one</option>
                <option value="under_50k">Under ₦50k</option>
                <option value="50k_150k">₦50k - ₦150k</option>
                <option value="150k_400k">₦150k - ₦400k</option>
                <option value="400k_1m">₦400k - ₦1m</option>
                <option value="over_1m">Over ₦1m</option>
                <option value="prefer_not">Prefer not to say</option>
              </select>
            </label>
            <label>Pay frequency
              <select value={payFrequency} onChange={(event) => setPayFrequency(event.target.value)}>
                <option value="">Choose one</option><option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option><option value="irregular">Irregular</option>
              </select>
            </label>
          </div>
        )}

        {step === 4 && (
          <div className="step-content">
            <h1>First goal and account</h1>
            <p className="muted">Give your dashboard a place to start.</p>
            <label>What do you want to do first?
              <select value={goal} onChange={(event) => setGoal(event.target.value)}>
                <option value="">Choose a goal</option>
                <option value="save">Save money</option>
                <option value="budget_better">Budget better</option>
                <option value="clear_debt">Clear debt</option>
                <option value="track_only">Track only</option>
              </select>
            </label>
            <label>Account name
              <input value={accountName} onChange={(event) => setAccountName(event.target.value)} placeholder="e.g. Everyday bank" />
            </label>
            <label>Account type
              <select value={accountType} onChange={(event) => setAccountType(event.target.value)}>
                <option value="cash">Cash</option><option value="bank">Bank</option><option value="wallet">Wallet</option>
              </select>
            </label>
            <label>Opening balance (minor units)
              <input type="number" min="0" step="1" value={openingBalance} onChange={(event) => setOpeningBalance(event.target.value)} />
            </label>
          </div>
        )}

        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="step-actions">
          {step > 1
            ? <button type="button" className="secondary-button" onClick={() => setStep(step - 1)}>Back</button>
            : <span />}
          <button type="button" className="primary-button" disabled={saving} onClick={saveStep}>
            {saving ? 'Saving...' : step === 4 ? 'Finish setup' : 'Save & continue'}
          </button>
        </div>
      </section>
    </main>
  )
}
