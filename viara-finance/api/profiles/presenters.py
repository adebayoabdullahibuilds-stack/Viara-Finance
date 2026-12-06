from core.constants import COUNTRIES, age_policy_message, allowed_age_bands
from ledger.models import Account

from .models import Profile


def profile_data(profile):
    return {
        "first_name": profile.first_name,
        "age_band": profile.age_band,
        "country": profile.country,
        "employment_statuses": profile.employment_statuses,
        "income_range": profile.income_range,
        "pay_frequency": profile.pay_frequency,
        "base_currency": profile.base_currency,
        "primary_goal": profile.primary_goal,
        "onboarding_step": profile.onboarding_step,
        "onboarding_completed": profile.onboarding_completed_at is not None,
        "theme": profile.theme,
    }


def account_data(account):
    if account is None:
        return None
    return {
        "id": str(account.id),
        "name": account.name,
        "type": account.type,
        "currency": account.currency,
        "opening_balance_minor": account.opening_balance_minor,
    }


def user_payload(user):
    profile, _created = Profile.objects.get_or_create(user=user)
    account = (
        Account.objects.filter(user=user, archived_at__isnull=True).order_by("created_at").first()
    )
    return {
        "id": str(user.id),
        "email": user.email,
        "profile": profile_data(profile),
        "account": account_data(account),
    }


def onboarding_payload(user):
    body = user_payload(user)
    return {
        "step": min(body["profile"]["onboarding_step"], 4),
        "completed": body["profile"]["onboarding_completed"],
        "profile": body["profile"],
        "account": body["account"],
        "allowed_age_bands": allowed_age_bands(),
        "allowed_countries": COUNTRIES,
        "age_policy_message": age_policy_message(),
    }
