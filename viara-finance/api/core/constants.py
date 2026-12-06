from django.conf import settings

CURRENCIES = ["NGN", "USD", "GBP", "EUR", "GHS", "KES", "ZAR"]

AGE_BANDS = ["16-17", "18-24", "25-30", "31+"]


def allowed_age_bands():
    if settings.ALLOW_UNDER_18_ONBOARDING:
        return AGE_BANDS
    return AGE_BANDS[1:]


def age_policy_message():
    if settings.ALLOW_UNDER_18_ONBOARDING:
        return ""
    return "For now, setup is available to people aged 18 and up."

EMPLOYMENT_STATUSES = [
    "student",
    "employed_full_time",
    "employed_part_time",
    "freelancer",
    "self_employed",
    "unemployed",
]

INCOME_RANGES = [
    "under_50k",
    "50k_150k",
    "150k_400k",
    "400k_1m",
    "over_1m",
    "prefer_not",
]

PAY_FREQUENCIES = ["weekly", "monthly", "irregular"]

PRIMARY_GOALS = ["save", "budget_better", "clear_debt", "track_only"]

ACCOUNT_TYPES = ["cash", "bank", "wallet"]

THEMES = ["light", "dark"]

COUNTRIES = ["NG", "GH", "KE", "ZA", "GB", "US", "CA", "DE", "FR", "NL", "AE"]
