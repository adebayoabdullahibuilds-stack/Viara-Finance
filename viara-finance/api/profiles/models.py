from django.conf import settings
from django.db import models

from core.constants import (
    AGE_BANDS,
    CURRENCIES,
    INCOME_RANGES,
    PAY_FREQUENCIES,
    PRIMARY_GOALS,
    THEMES,
)
from core.models import TimeStampedModel


class Profile(TimeStampedModel):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="profile",
    )
    first_name = models.CharField(max_length=80, blank=True, default="")
    age_band = models.CharField(
        max_length=8,
        blank=True,
        default="",
        choices=[(value, value) for value in AGE_BANDS],
    )
    country = models.CharField(max_length=2, default="NG")
    employment_statuses = models.JSONField(default=list)
    income_range = models.CharField(
        max_length=16,
        blank=True,
        default="",
        choices=[(value, value) for value in INCOME_RANGES],
    )
    pay_frequency = models.CharField(
        max_length=16,
        blank=True,
        default="",
        choices=[(value, value) for value in PAY_FREQUENCIES],
    )
    base_currency = models.CharField(
        max_length=3,
        default="NGN",
        choices=[(value, value) for value in CURRENCIES],
    )
    primary_goal = models.CharField(
        max_length=32,
        blank=True,
        default="",
        choices=[(value, value) for value in PRIMARY_GOALS],
    )
    onboarding_step = models.PositiveSmallIntegerField(default=1)
    onboarding_completed_at = models.DateTimeField(null=True, blank=True)
    theme = models.CharField(
        max_length=8,
        default="light",
        choices=[(value, value) for value in THEMES],
    )

    def __str__(self):
        return self.first_name or self.user.email
