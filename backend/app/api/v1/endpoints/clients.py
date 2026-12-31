from fastapi import APIRouter, status

from app.schemas.client import ClientCreate, ClientResponse

router = APIRouter()


@router.post(
    "/clients",
    response_model=ClientResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_client(client: ClientCreate):
    return {
        "id": 1,
        "client_name": client.client_name,
        "email": client.email,
        "status": "active",
    }
