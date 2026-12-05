from django.utils import timezone
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.token_blacklist.models import BlacklistedToken, OutstandingToken
from rest_framework_simplejwt.tokens import RefreshToken

from .cookies import clear_refresh_cookie, set_refresh_cookie
from .models import User


def issue_session(user, response):
    refresh = RefreshToken.for_user(user)
    set_refresh_cookie(response, str(refresh))
    user.last_login = timezone.now()
    user.save(update_fields=["last_login"])
    return str(refresh.access_token)


def blacklist_refresh(raw_token):
    if not raw_token:
        return
    try:
        RefreshToken(raw_token).blacklist()
    except TokenError:
        return


def blacklist_all_refresh_tokens(user):
    for outstanding in OutstandingToken.objects.filter(user=user):
        BlacklistedToken.objects.get_or_create(token=outstanding)


def user_from_refresh(raw_token):
    token = RefreshToken(raw_token)
    user_id = token.get("user_id")
    token.blacklist()
    return User.objects.get(pk=user_id, is_active=True)
