from rest_framework.response import Response


def error_response(code, message, status, fields=None):
    return Response(
        {"error": {"code": code, "message": message, "fields": fields or {}}},
        status=status,
    )
