from django.test import TestCase
from rest_framework.test import APIClient

from accounts.models import User


class AuthFlowTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_register_sets_refresh_cookie_and_returns_access(self):
        response = self.client.post(
            "/api/v1/auth/register/",
            {"email": "Ada@example.com", "password": "StrongPass123!"},
            format="json",
        )
        self.assertEqual(response.status_code, 201)
        self.assertIn("access", response.data)
        self.assertIn("viara_refresh", response.cookies)
        self.assertTrue(response.cookies["viara_refresh"]["httponly"])
        self.assertEqual(User.objects.get().email, "ada@example.com")

    def test_login_and_refresh_cookie_round_trip(self):
        user = User.objects.create_user(email="ada@example.com", password="StrongPass123!")
        login = self.client.post(
            "/api/v1/auth/login/",
            {"email": "ada@example.com", "password": "StrongPass123!"},
            format="json",
        )
        self.assertEqual(login.status_code, 200)

        refresh = self.client.post("/api/v1/auth/refresh/", {}, format="json")
        self.assertEqual(refresh.status_code, 200)
        self.assertIn("access", refresh.data)
        self.assertIn("viara_refresh", refresh.cookies)
        self.assertTrue(user.profile.onboarding_step >= 1)

    def test_logout_clears_refresh_cookie(self):
        self.client.post(
            "/api/v1/auth/register/",
            {"email": "ada@example.com", "password": "StrongPass123!"},
            format="json",
        )
        response = self.client.post("/api/v1/auth/logout/", {}, format="json")
        self.assertEqual(response.status_code, 200)
        self.assertIn("viara_refresh", response.cookies)
        self.assertEqual(response.cookies["viara_refresh"].value, "")
