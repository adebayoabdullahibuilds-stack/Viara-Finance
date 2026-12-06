from django.contrib.auth.tokens import default_token_generator
from django.core import mail
from django.core.cache import cache
from django.test import TestCase, override_settings
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_encode
from rest_framework.test import APIClient
from rest_framework_simplejwt.token_blacklist.models import BlacklistedToken, OutstandingToken

from accounts.models import User


class AuthFlowTests(TestCase):
    def setUp(self):
        cache.clear()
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
        register = self.client.post(
            "/api/v1/auth/register/",
            {"email": "ada@example.com", "password": "StrongPass123!"},
            format="json",
        )
        refresh_token = register.cookies["viara_refresh"].value
        response = self.client.post("/api/v1/auth/logout/", {}, format="json")
        self.assertEqual(response.status_code, 200)
        self.assertIn("viara_refresh", response.cookies)
        self.assertEqual(response.cookies["viara_refresh"].value, "")
        self.client.cookies["viara_refresh"] = refresh_token
        refresh_response = self.client.post("/api/v1/auth/refresh/", {}, format="json")
        self.assertEqual(refresh_response.status_code, 401)

    def test_duplicate_registration_does_not_disclose_email_status(self):
        User.objects.create_user(email="ada@example.com", password="StrongPass123!")

        response = self.client.post(
            "/api/v1/auth/register/",
            {"email": "Ada@example.com", "password": "AnotherStrong123!"},
            format="json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertNotIn("already exists", str(response.data).lower())
        self.assertEqual(response.data["error"]["fields"]["email"][0],
                         "Could not create your account. Please try again.")

    def test_registration_rejects_invalid_email_and_weak_password(self):
        invalid_email = self.client.post(
            "/api/v1/auth/register/",
            {"email": "not-an-email", "password": "StrongPass123!"},
            format="json",
        )
        weak_password = self.client.post(
            "/api/v1/auth/register/",
            {"email": "ada@example.com", "password": "short"},
            format="json",
        )

        self.assertEqual(invalid_email.status_code, 400)
        self.assertIn("email", invalid_email.data["error"]["fields"])
        self.assertEqual(weak_password.status_code, 400)
        self.assertIn("password", weak_password.data["error"]["fields"])

    def test_invalid_credentials_use_a_generic_message(self):
        User.objects.create_user(email="ada@example.com", password="StrongPass123!")

        response = self.client.post(
            "/api/v1/auth/login/",
            {"email": "ada@example.com", "password": "wrong"},
            format="json",
        )

        self.assertEqual(response.status_code, 401)
        self.assertEqual(response.data["error"]["message"], "Email or password is incorrect.")

    def test_password_reset_request_validates_email_syntax(self):
        response = self.client.post(
            "/api/v1/auth/password-reset/", {"email": "not-an-email"}, format="json"
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.data["error"]["code"], "validation_error")

    def test_password_reset_request_sends_one_time_link_only_for_existing_users(self):
        user = User.objects.create_user(email="ada@example.com", password="StrongPass123!")

        known_response = self.client.post(
            "/api/v1/auth/password-reset/", {"email": user.email}, format="json"
        )
        self.assertEqual(known_response.status_code, 200)
        self.assertEqual(len(mail.outbox), 1)
        self.assertIn("/reset-password/", mail.outbox[0].body)

        unknown_response = self.client.post(
            "/api/v1/auth/password-reset/", {"email": "unknown@example.com"}, format="json"
        )
        self.assertEqual(unknown_response.status_code, 200)
        self.assertEqual(known_response.data, unknown_response.data)
        self.assertEqual(len(mail.outbox), 1)

    def test_password_reset_revokes_existing_refresh_tokens(self):
        user = User.objects.create_user(email="ada@example.com", password="StrongPass123!")
        login = self.client.post(
            "/api/v1/auth/login/",
            {"email": user.email, "password": "StrongPass123!"},
            format="json",
        )
        refresh_token = login.cookies["viara_refresh"].value
        user.refresh_from_db()
        response = self.client.post(
            "/api/v1/auth/password-reset/confirm/",
            {
                "uid": urlsafe_base64_encode(force_bytes(user.pk)),
                "token": default_token_generator.make_token(user),
                "password": "VioletRiver!9082",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 200, response.data)
        outstanding = OutstandingToken.objects.get(token=refresh_token)
        self.assertTrue(BlacklistedToken.objects.filter(token=outstanding).exists())
        self.client.cookies["viara_refresh"] = refresh_token
        refresh_response = self.client.post("/api/v1/auth/refresh/", {}, format="json")
        self.assertEqual(refresh_response.status_code, 401)

    def test_auth_endpoints_are_rate_limited(self):
        cache.clear()
        payload = {"email": "not-an-email", "password": "short"}
        responses = [
            self.client.post("/api/v1/auth/register/", payload, format="json")
            for _ in range(11)
        ]

        self.assertTrue(all(response.status_code == 400 for response in responses[:10]))
        self.assertEqual(responses[10].status_code, 429)
        cache.clear()

    @override_settings(REFRESH_COOKIE_SECURE=True)
    def test_refresh_cookie_can_be_marked_secure(self):
        response = self.client.post(
            "/api/v1/auth/register/",
            {"email": "secure@example.com", "password": "StrongPass123!"},
            format="json",
        )

        self.assertTrue(response.cookies["viara_refresh"]["secure"])
