from django.urls import path

from accounts.views import (
    login,
    logout,
    me,
    password_reset_confirm,
    password_reset_request,
    refresh,
    register,
)
from profiles.views import onboarding, profile

from .views import health

urlpatterns = [
    path("health/", health, name="health"),
    path("auth/register/", register, name="auth-register"),
    path("auth/login/", login, name="auth-login"),
    path("auth/logout/", logout, name="auth-logout"),
    path("auth/refresh/", refresh, name="auth-refresh"),
    path("auth/me/", me, name="auth-me"),
    path("auth/password-reset/", password_reset_request, name="password-reset-request"),
    path("auth/password-reset/confirm/", password_reset_confirm, name="password-reset-confirm"),
    path("profile/", profile, name="profile"),
    path("onboarding/", onboarding, name="onboarding"),
]
