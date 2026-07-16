from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, EmailStr


class UserCreate(BaseModel):
    email: EmailStr
    username: str =  Field(min_length=1, max_length=30)
    name: str = Field(min_length=1, max_length=30)
    password: str
    country_code: str #iso country code
    

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    username: str | None
    name: str
    points: int | None
    country_code: str

    model_config = ConfigDict(from_attributes=True)


class ForgotPasswordRequest(BaseModel):
    email: str

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str