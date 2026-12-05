from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken

from accounts.models import User


class OnboardingTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(email="ada@example.com", password="StrongPass123!")
        access = str(RefreshToken.for_user(self.user).access_token)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {access}")

    def save_step(self, step, payload):
        return self.client.put(
            "/api/v1/onboarding/",
            {"step": step, **payload},
            format="json",
        )

    def test_full_onboarding_creates_account_and_completes(self):
        response = self.save_step(
            1,
            {"first_name": "Ada", "age_band": "18-24", "country": "NG"},
        )
        self.assertEqual(response.status_code, 200)
        response = self.save_step(2, {"employment_statuses": ["student", "freelancer"]})
        self.assertEqual(response.status_code, 200)
        response = self.save_step(
            3,
            {
                "base_currency": "NGN",
                "income_range": "50k_150k",
                "pay_frequency": "monthly",
            },
        )
        self.assertEqual(response.status_code, 200)
        response = self.save_step(
            4,
            {
                "primary_goal": "save",
                "account_name": "Everyday bank",
                "account_type": "bank",
                "opening_balance_minor": 125000,
            },
        )
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data["completed"])
        self.assertEqual(response.data["account"]["opening_balance_minor"], 125000)
        self.user.refresh_from_db()
        self.assertTrue(self.user.profile.onboarding_completed_at is not None)

    def test_employed_full_time_and_unemployed_are_mutually_exclusive(self):
        response = self.save_step(
            2,
            {"employment_statuses": ["employed_full_time", "unemployed"]},
        )
        self.assertEqual(response.status_code, 400)

    def test_onboarding_resumes_at_saved_step(self):
        self.save_step(
            1,
            {"first_name": "Ada", "age_band": "18-24", "country": "NG"},
        )
        response = self.client.get("/api/v1/onboarding/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["step"], 2)
        self.assertEqual(response.data["profile"]["first_name"], "Ada")
