
import asyncio

from app.core.security.api_keys import (
    generate_api_key,
    hash_api_key,
)
from app.core.security.auth import API_KEY_REGISTRY


async def main():
    api_key = generate_api_key()
    stored_hash = hash_api_key(api_key)

    API_KEY_REGISTRY[stored_hash] = "test_client_101"

    print("Temporary API key:", api_key)
    print("Client registered:", "test_client_101")

    print("\nKeep this process running to preserve the registry.")
    print("Press Ctrl+C to stop.")

    try:
        await asyncio.Event().wait()
    except asyncio.CancelledError:
        pass


if __name__ == "__main__":
    asyncio.run(main())
