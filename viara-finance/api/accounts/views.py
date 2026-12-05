import logging
import smtplib

from django.contrib.auth import authenticate
from django.contrib.auth.tokens import default_token_generator
from django.db import IntegrityError, transaction
from django.conf import settings
from django.core.mail import send_mail
from django.utils.http import urlsafe_base64_encode
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_decode
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes, throttle_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.exceptions import TokenError

from profiles.presenters import user_payload

from .cookies import clear_refresh_cookie
from .models import User
from .serializers import (
    LoginSerializer,
    PasswordResetConfirmSerializer,
    PasswordResetRequestSerializer,
    RegisterSerializer,
)
from .throttles import AuthRateThrottle
from .tokens import blacklist_refresh, issue_session, user_from_refresh

logger = logging.getLogger(__name__)


def error_response(code, message, fields=None, status_code=status.HTTP_400_BAD_REQUEST):
    return Response(
        {"error": {"code": code, "message": message, "fields": fields or {}}},
        status=status_code,
    )


@api_view(["POST"])
@permission_classes([AllowAny])
@throttle_classes([AuthRateThrottle])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if not serializer.is_valid():
        return error_response(
            "validation_error", "Check the highlighted fields.", serializer.errors
        )
    try:
        with transaction.atomic():
            user = User.objects.create_user(
                email=serializer.validated_data["email"],
                password=serializer.validated_data["password"],
            )
    except IntegrityError:
        return error_response(
            "validation_error",
            "Check the highlighted fields.",
            {"email": ["Could not create your account. Please try again."]},
        )
    response = Response({"access": "", "user": user_payload(user)}, status=status.HTTP_201_CREATED)
    response.data["access"] = issue_session(user, response)
    return response


@api_view(["POST"])
@permission_classes([AllowAny])
@throttle_classes([AuthRateThrottle])
def login(request):
    serializer = LoginSerializer(data=request.data)
    if not serializer.is_valid():
        return error_response(
            "validation_error", "Check the highlighted fields.", serializer.errors
        )
    user = authenticate(
        request,
        username=serializer.validated_data["email"].strip().lower(),
        password=serializer.validated_data["password"],
    )
    if user is None:
        return error_response(
            "invalid_credentials",
            "Email or password is incorrect.",
            status_code=status.HTTP_401_UNAUTHORIZED,
        )
    response = Response({"access": "", "user": user_payload(user)})
    response.data["access"] = issue_session(user, response)
    return response


@api_view(["POST"])
@permission_classes([AllowAny])
@throttle_classes([AuthRateThrottle])
def refresh(request):
    raw_token = request.COOKIES.get("viara_refresh")
    if not raw_token:
        return error_response(
            "refresh_required", "Sign in again.", status_code=status.HTTP_401_UNAUTHORIZED
        )
    try:
        user = user_from_refresh(raw_token)
    except (TokenError, User.DoesNotExist):
        return error_response(
            "invalid_refresh", "Sign in again.", status_code=status.HTTP_401_UNAUTHORIZED
        )
    response = Response({"access": ""})
    response.data["access"] = issue_session(user, response)
    return response


@api_view(["POST"])
@permission_classes([AllowAny])
@throttle_classes([AuthRateThrottle])
def logout(request):
    raw_token = request.COOKIES.get("viara_refresh")
    blacklist_refresh(raw_token)
    response = Response({"success": True})
    clear_refresh_cookie(response)
    return response


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def me(request):
    return Response({"user": user_payload(request.user)})


@api_view(["POST"])
@permission_classes([AllowAny])
@throttle_classes([AuthRateThrottle])
def password_reset_request(request):
    serializer = PasswordResetRequestSerializer(data=request.data)
    if not serializer.is_valid():
        return error_response(
            "validation_error", "Check the highlighted fields.", serializer.errors
        )
    email = serializer.validated_data["email"].strip().lower()
    user = User.objects.filter(email=email, is_active=True).first()
    if user is not None:
        uid = urlsafe_base64_encode(force_bytes(user.pk))
        token = default_token_generator.make_token(user)
        reset_url = (
            f"{settings.FRONTEND_BASE_URL.rstrip('/')}/reset-password/{uid}/{token}"
        )
        try:
            sent = send_mail(
                "Reset your Viara Finance password",
                f"Use this link to reset your password. It expires in 30 minutes:\n\n{reset_url}",
                settings.DEFAULT_FROM_EMAIL,
                [user.email],
                fail_silently=False,
            )
            if not sent:
                logger.error("Password reset email was not accepted for delivery.")
        except (OSError, smtplib.SMTPException):
            logger.exception("Could not send a password reset email.")
    return Response({"success": True})


@api_view(["POST"])
@permission_classes([AllowAny])
@throttle_classes([AuthRateThrottle])
def password_reset_confirm(request):
    serializer = PasswordResetConfirmSerializer(data=request.data)
    if not serializer.is_valid():
        return error_response(
            "validation_error", "Check the highlighted fields.", serializer.errors
        )
    try:
        user_id = urlsafe_base64_decode(serializer.validated_data["uid"]).decode()
        user = User.objects.get(pk=user_id)
    except (ValueError, TypeError, OverflowError, User.DoesNotExist):
        return error_response("invalid_reset", "This reset link is invalid or has expired.")
    if not default_token_generator.check_token(user, serializer.validated_data["token"]):
        return error_response("invalid_reset", "This reset link is invalid or has expired.")
    user.set_password(serializer.validated_data["password"])
    user.save(update_fields=["password"])
    from .tokens import blacklist_all_refresh_tokens

    blacklist_all_refresh_tokens(user)
    return Response({"success": True})
