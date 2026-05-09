"""Magic link token generation and email sending."""

import secrets
from datetime import datetime, timedelta, timezone

from itsdangerous import URLSafeTimedSerializer

from backend.config import settings


def _serializer() -> URLSafeTimedSerializer:
    return URLSafeTimedSerializer(settings.SECRET_KEY)


def generate_token(email: str) -> str:
    """Create a time-limited magic link token."""
    signer = _serializer()
    return signer.dumps(email, salt="magic-link")


def verify_token(token: str, max_age: int = 900) -> str | None:
    """Validate a magic link token and return the email, or None if expired/invalid."""
    signer = _serializer()
    try:
        return signer.loads(token, salt="magic-link", max_age=max_age)
    except Exception:
        return None


def send_magic_link_email(email: str, token: str) -> None:
    """Send the magic link email (SMTP in production, console in dev)."""
    link = f"{settings.FRONTEND_URL}/auth/verify?token={token}"
    subject = "Your DailyMind sign-in link"
    body = (
        f"Hi there,\n\n"
        f"Click the link below to sign in to DailyMind:\n\n{link}\n\n"
        f"This link expires in 15 minutes.\n\n"
        f"If you didn't request this, you can safely ignore this email."
    )

    if settings.SMTP_USER and settings.SMTP_PASSWORD:
        try:
            import aiosmtplib

            from email.message import EmailMessage

            msg = EmailMessage()
            msg["From"] = settings.SMTP_FROM
            msg["To"] = email
            msg["Subject"] = subject
            msg.set_content(body)

            aiosmtplib.send(
                msg,
                hostname=settings.SMTP_HOST,
                port=settings.SMTP_PORT,
                username=settings.SMTP_USER,
                password=settings.SMTP_PASSWORD,
                start_tls=True,
            )
            return
        except Exception:
            pass

    # Fallback: print to console
    print(f"\n[MAGIC LINK] To: {email}\nLink: {link}\n")