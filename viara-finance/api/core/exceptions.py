from rest_framework.exceptions import (
    AuthenticationFailed,
    NotAuthenticated,
    PermissionDenied,
    Throttled,
    ValidationError,
)
from rest_framework.views import exception_handler as drf_exception_handler


def api_exception_handler(exc, context):
    response = drf_exception_handler(exc, context)
    if response is None:
        return None
    if isinstance(response.data, dict) and isinstance(response.data.get("error"), dict):
        return response

    fields = {}
    if isinstance(exc, Throttled):
        code = "rate_limited"
        message = "Too many attempts. Wait a moment and try again."
    elif isinstance(exc, (NotAuthenticated, AuthenticationFailed)):
        code = "not_authenticated"
        message = "Sign in to continue."
    elif isinstance(exc, PermissionDenied):
        code = "permission_denied"
        message = "You can't do that."
    elif isinstance(exc, ValidationError):
        code = "validation_error"
        message = "Check the highlighted fields."
        fields = _field_errors(response.data)
    else:
        code = "error"
        message = "Something went wrong. Try again."
        if isinstance(response.data, dict) and "detail" in response.data:
            message = str(response.data["detail"])

    response.data = {"error": {"code": code, "message": message, "fields": fields}}
    return response


def _field_errors(data):
    if not isinstance(data, dict):
        return {"non_field_errors": [str(data)]}
    fields = {}
    for key, value in data.items():
        if key == "detail":
            continue
        if isinstance(value, list):
            fields[key] = [str(item) for item in value]
        else:
            fields[key] = [str(value)]
    return fields
