from pydantic import BaseModel, ConfigDict, Field, EmailStr


class UserCreate(BaseModel):
    email: EmailStr
    username: str =  Field(min_length=1, max_length=30)
    name: str = Field(min_length=1, max_length=30)
    password: str
    

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    username: str | None
    name: str
    points: int | None

    model_config = ConfigDict(from_attributes=True)