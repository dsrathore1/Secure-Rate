from app.core.security.api_keys import (
    generate_api_key,
    hash_api_key,
    verify_api_key,
)


def main():
    api_key = generate_api_key()

    stored_hash = hash_api_key(api_key)

    valid_key = verify_api_key(
        api_key,
        stored_hash,
    )

    invalid_key = verify_api_key(
        "sr_live_invalid_key",
        stored_hash,
    )

    print("Valid API key:", valid_key)
    print("Invalid API key:", invalid_key)


if __name__ == "__main__":
    main()
