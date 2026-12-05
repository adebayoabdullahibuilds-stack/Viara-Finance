from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .presenters import onboarding_payload
from .serializers import OnboardingUpdateSerializer, ProfileUpdateSerializer


def error_response(code, message, fields=None, status_code=status.HTTP_400_BAD_REQUEST):
    return Response(
        {"error": {"code": code, "message": message, "fields": fields or {}}},
        status=status_code,
    )


@api_view(["GET", "PUT", "PATCH"])
@permission_classes([IsAuthenticated])
def onboarding(request):
    profile = request.user.profile
    if request.method == "GET":
        return Response(onboarding_payload(request.user))

    if request.method == "PATCH":
        return error_response("method_not_allowed", "Use PUT to save an onboarding step.")

    serializer = OnboardingUpdateSerializer(data=request.data, context={"profile": profile})
    if not serializer.is_valid():
        return error_response(
            "validation_error", "Check the highlighted fields.", serializer.errors
        )
    profile = serializer.save()
    return Response(onboarding_payload(request.user))


@api_view(["GET", "PUT", "PATCH"])
@permission_classes([IsAuthenticated])
def profile(request):
    profile = request.user.profile
    if request.method == "GET":
        return Response(
            {
                "profile": {
                    "first_name": profile.first_name,
                    "age_band": profile.age_band,
                    "country": profile.country,
                    "employment_statuses": profile.employment_statuses,
                    "income_range": profile.income_range,
                    "pay_frequency": profile.pay_frequency,
                    "base_currency": profile.base_currency,
                    "primary_goal": profile.primary_goal,
                    "onboarding_step": profile.onboarding_step,
                    "onboarding_completed": profile.onboarding_completed_at is not None,
                    "theme": profile.theme,
                }
            }
        )

    serializer = ProfileUpdateSerializer(data=request.data, context={"profile": profile})
    if not serializer.is_valid():
        return error_response(
            "validation_error", "Check the highlighted fields.", serializer.errors
        )
    profile = serializer.save()
    return Response(
        {
            "profile": {
                "first_name": profile.first_name,
                "theme": profile.theme,
                "onboarding_completed": profile.onboarding_completed_at is not None,
            }
        }
    )
