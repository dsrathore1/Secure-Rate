import secrets
import hashlib
import hmac

API_KEY_PREFIX = "sr_live_"


def generate_api_key() -> str:
    token = secrets.token_urlsafe(32)
    return f"{API_KEY_PREFIX}{token}"


def hash_api_key(api_key: str) -> str:
    return hashlib.sha256(api_key.encode("utf-8")).hexdigest()


def verify_api_key(
    provided_key: str,
    stored_hash: str,
) -> bool:

    provided_hash = hash_api_key(provided_key)

    return hmac.compare_digest(
        provided_hash,
        stored_hash,
    )
