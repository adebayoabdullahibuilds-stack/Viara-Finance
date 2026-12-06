from django.core.exceptions import ImproperlyConfigured

from .settings import *  # noqa: F403
from .settings import SECRET_KEY

DEBUG = False
if len(SECRET_KEY) < 32 or SECRET_KEY == "development-only-secret-key-change-me":
    raise ImproperlyConfigured("Set a unique DJANGO_SECRET_KEY of at least 32 characters.")
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
REFRESH_COOKIE_SECURE = True
