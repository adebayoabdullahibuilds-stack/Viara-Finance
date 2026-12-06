from django.db import transaction
from django.utils import timezone
from rest_framework import serializers

from core.constants import (
    ACCOUNT_TYPES,
    COUNTRIES,
    CURRENCIES,
    EMPLOYMENT_STATUSES,
    INCOME_RANGES,
    PAY_FREQUENCIES,
    PRIMARY_GOALS,
    THEMES,
    allowed_age_bands,
    age_policy_message,
)
from ledger.models import Account

from .models import Profile


def clean_name(value, empty_message):
    cleaned = " ".join(value.split())
    if not cleaned:
        raise serializers.ValidationError(empty_message)
    return cleaned


class Step1Serializer(serializers.Serializer):
    first_name = serializers.CharField(max_length=80)
    age_band = serializers.CharField(max_length=8)
    country = serializers.ChoiceField(choices=COUNTRIES)

    def validate_first_name(self, value):
        return clean_name(value, "Enter your first name.")

    def validate_age_band(self, value):
        if value not in allowed_age_bands():
            raise serializers.ValidationError(
                age_policy_message() or "Choose an available age range."
            )
        return value


class Step2Serializer(serializers.Serializer):
    employment_statuses = serializers.ListField(
        child=serializers.ChoiceField(choices=EMPLOYMENT_STATUSES),
        allow_empty=False,
    )

    def validate_employment_statuses(self, value):
        if len(value) != len(set(value)):
            raise serializers.ValidationError("Choose each option once.")
        if "employed_full_time" in value and "unemployed" in value:
            raise serializers.ValidationError(
                "Full-time work and unemployed cannot both be selected."
            )
        return value


class Step3Serializer(serializers.Serializer):
    base_currency = serializers.ChoiceField(choices=CURRENCIES)
    income_range = serializers.ChoiceField(choices=INCOME_RANGES)
    pay_frequency = serializers.ChoiceField(choices=PAY_FREQUENCIES)


class Step4Serializer(serializers.Serializer):
    primary_goal = serializers.ChoiceField(choices=PRIMARY_GOALS)
    account_name = serializers.CharField(max_length=80)
    account_type = serializers.ChoiceField(choices=ACCOUNT_TYPES)
    account_currency = serializers.ChoiceField(choices=CURRENCIES, required=False)
    opening_balance_minor = serializers.IntegerField(min_value=0, required=False, default=0)

    def validate_account_name(self, value):
        return clean_name(value, "Name this account.")

    def validate_opening_balance_minor(self, value):
        raw = self.initial_data.get("opening_balance_minor", 0)
        if isinstance(raw, bool) or isinstance(raw, float):
            raise serializers.ValidationError("Enter a whole number of minor units.")
        return value


class OnboardingUpdateSerializer(serializers.Serializer):
    step = serializers.IntegerField(min_value=1, max_value=4)

    STEP_SERIALIZERS = {
        1: Step1Serializer,
        2: Step2Serializer,
        3: Step3Serializer,
        4: Step4Serializer,
    }

    def validate(self, attrs):
        profile = self.context["profile"]
        step = attrs["step"]
        if profile.onboarding_completed_at is None and step > profile.onboarding_step:
            raise serializers.ValidationError({"step": "Finish the earlier step first."})
        nested = self.STEP_SERIALIZERS[step](data=self.initial_data)
        nested.is_valid(raise_exception=True)
        attrs["details"] = nested.validated_data
        if step == 4:
            attrs["details"].setdefault("account_currency", profile.base_currency)
        return attrs

    def save(self):
        profile = self.context["profile"]
        user = profile.user
        step = self.validated_data["step"]
        details = self.validated_data["details"]
        with transaction.atomic():
            if step == 1:
                profile.first_name = details["first_name"]
                profile.age_band = details["age_band"]
                profile.country = details["country"]
            elif step == 2:
                profile.employment_statuses = details["employment_statuses"]
            elif step == 3:
                profile.base_currency = details["base_currency"]
                profile.income_range = details["income_range"]
                profile.pay_frequency = details["pay_frequency"]
                account = _first_account(user)
                if account is not None and account.currency != profile.base_currency:
                    account.currency = profile.base_currency
                    account.save(update_fields=["currency", "updated_at"])
            elif step == 4:
                profile.primary_goal = details["primary_goal"]
                _save_first_account(user, details["account_currency"], details)
                if profile.onboarding_completed_at is None:
                    profile.onboarding_completed_at = timezone.now()
                profile.onboarding_step = 5
            if step < 4:
                profile.onboarding_step = max(profile.onboarding_step, step + 1)
            profile.save()
        return profile


class ProfileUpdateSerializer(serializers.Serializer):
    first_name = serializers.CharField(max_length=80, required=False)
    theme = serializers.ChoiceField(choices=THEMES, required=False)

    def validate_first_name(self, value):
        return clean_name(value, "Enter your first name.")

    def validate(self, attrs):
        if not attrs:
            raise serializers.ValidationError("Nothing to update.")
        return attrs

    def save(self):
        profile = Profile.objects.select_for_update().get(pk=self.context["profile"].pk)
        with transaction.atomic():
            if "first_name" in self.validated_data:
                profile.first_name = self.validated_data["first_name"]
            if "theme" in self.validated_data:
                profile.theme = self.validated_data["theme"]
            profile.save()
        return profile


def _first_account(user):
    return (
        Account.objects.filter(user=user, archived_at__isnull=True).order_by("created_at").first()
    )


def _save_first_account(user, currency, details):
    account = _first_account(user)
    if account is None:
        account = Account(user=user, currency=currency)
    account.name = details["account_name"]
    account.type = details["account_type"]
    account.currency = currency or "NGN"
    account.opening_balance_minor = details["opening_balance_minor"]
    account.save()
    return account
