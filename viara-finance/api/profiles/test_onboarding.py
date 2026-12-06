from django.test import TestCase, override_settings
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
                "account_currency": "GBP",
                "opening_balance_minor": 125000,
            },
        )
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data["completed"])
        self.assertEqual(response.data["account"]["opening_balance_minor"], 125000)
        self.assertEqual(response.data["account"]["currency"], "GBP")
        self.user.refresh_from_db()
        self.assertTrue(self.user.profile.onboarding_completed_at is not None)
        self.assertEqual(self.user.accounts.count(), 1)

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

    def test_age_band_policy_defaults_to_adults_and_can_be_enabled(self):
        response = self.client.get("/api/v1/onboarding/")
        self.assertNotIn("16-17", response.data["allowed_age_bands"])
        self.assertTrue(response.data["age_policy_message"])

        with override_settings(ALLOW_UNDER_18_ONBOARDING=True):
            response = self.client.get("/api/v1/onboarding/")
            self.assertIn("16-17", response.data["allowed_age_bands"])
            response = self.save_step(
                1,
                {"first_name": "Ada", "age_band": "16-17", "country": "NG"},
            )
            self.assertEqual(response.status_code, 200)

    def test_under_18_age_band_is_rejected_by_default(self):
        response = self.save_step(
            1,
            {"first_name": "Ada", "age_band": "16-17", "country": "NG"},
        )
        self.assertEqual(response.status_code, 400)
        self.assertIn("age_band", response.data["error"]["fields"])

    def test_opening_balance_rejects_fractional_minor_units(self):
        self.save_step(1, {"first_name": "Ada", "age_band": "18-24", "country": "NG"})
        self.save_step(2, {"employment_statuses": ["student"]})
        self.save_step(
            3,
            {
                "base_currency": "NGN",
                "income_range": "50k_150k",
                "pay_frequency": "monthly",
            },
        )
        response = self.save_step(
            4,
            {
                "primary_goal": "save",
                "account_name": "Everyday bank",
                "account_type": "bank",
                "opening_balance_minor": 125.5,
            },
        )
        self.assertEqual(response.status_code, 400)

    def test_step_two_validates_supported_employment_status_values(self):
        response = self.save_step(2, {"employment_statuses": ["something_else"]})
        self.assertEqual(response.status_code, 400)
