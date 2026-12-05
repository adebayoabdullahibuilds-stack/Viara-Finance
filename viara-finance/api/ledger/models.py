from django.conf import settings
from django.db import models

from core.constants import ACCOUNT_TYPES
from core.models import TimeStampedModel


class Account(TimeStampedModel):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="accounts",
    )
    name = models.CharField(max_length=80)
    type = models.CharField(max_length=16, choices=[(value, value) for value in ACCOUNT_TYPES])
    currency = models.CharField(max_length=3)
    opening_balance_minor = models.BigIntegerField(default=0)
    archived_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return self.name
