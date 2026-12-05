# Authentication manual verification

Run the API and web app locally, then use a private browser window.

1. Register with an invalid email and with a password shorter than eight characters. Confirm inline errors appear, identify their fields, and the submit button is keyboard-operable.
2. Register with a valid email and strong password. Confirm setup opens and no access token appears in local storage, session storage, or the URL. In browser storage, the `viara_refresh` cookie should be httpOnly and SameSite=Lax; in production it must also be Secure.
3. Attempt to register the same address again. Confirm the response does not say the email is already registered. Try an unknown email and a known email with the wrong password; both login failures should use the same plain-language message.
4. Reload while signed in. Confirm the app silently refreshes and restores the session. In DevTools, expire or replace the in-memory access token, perform an authenticated action, and confirm one refresh and one retry occurs. A second 401 should send the user to sign in without a redirect loop.
5. Visit `/login` and `/register` while signed in. Confirm each redirects to the dashboard or onboarding as appropriate. While signed out, open `/` and an app route directly; confirm app routes require login.
6. Log out. Confirm the client returns to the signed-out state and the refresh cookie is cleared. Confirm a previously issued refresh token no longer works.
7. Submit the password-reset request with malformed email data and confirm field validation. Submit it with both known and unknown addresses; the response should be identical. In local development, retrieve the one-time link from the API console email output. Confirm a valid reset changes the password and invalidates prior refresh tokens.
8. Submit more than ten authentication requests from the same IP in one minute. Confirm the endpoint returns HTTP 429; wait for the window to expire before continuing.

Before production, configure and verify the SMTP email backend, sender address, and `FRONTEND_BASE_URL`. Delivery failures are logged server-side while the public response stays generic to avoid account enumeration.
