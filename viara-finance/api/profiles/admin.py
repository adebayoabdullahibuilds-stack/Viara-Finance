from django.contrib import admin

from .models import Profile


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "first_name", "base_currency", "onboarding_step")
    search_fields = ("user__email", "first_name")
