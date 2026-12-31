from pydantic import BaseModel, EmailStr, Field


class ClientCreate(BaseModel):
    client_name: str = Field(min_length=3, max_length=100)

    email: EmailStr


class ClientResponse(BaseModel):
    id: int
    client_name: str
    email: EmailStr
    status: str
