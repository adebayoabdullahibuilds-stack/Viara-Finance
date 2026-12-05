import { formatAmount } from '../lib/money'
import { useAuth } from '../auth/AuthContext'

export function Dashboard() {
  const { user } = useAuth()
  return (
    <section className="dashboard">
      <div>
        <p className="eyebrow">Your money</p>
        <h1>Good to see you, {user?.profile.first_name || 'friend'}.</h1>
      </div>
      <div className="empty-card">
        <div className="empty-icon">₦</div>
        <h2>Your dashboard is ready</h2>
        <p>Start by adding a transaction. We’ll keep the totals clear as you go.</p>
        <button type="button" className="primary-button">Add your first transaction</button>
        <p className="amount-preview">{formatAmount(0, user?.profile.base_currency)}</p>
      </div>
    </section>
  )
}
