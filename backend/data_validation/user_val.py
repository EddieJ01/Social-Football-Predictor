from datetime import datetime
from typing import Annotated
from pydantic import BaseModel, ConfigDict, Field, EmailStr, StringConstraints, field_validator
import re



class UserCreate(BaseModel):
    email: EmailStr
    username: str =  Field(min_length=1, max_length=30)
    name: str = Field(min_length=1, max_length=30)
    password: str
    country_code: str #iso country code

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str) -> str:
        if len(value) < 8:
            raise ValueError("Password must be at least 8 characters long")
        if not re.search(r"[A-Z]", value):
            raise ValueError("Password must contain an uppercase letter")
        if not re.search(r"[a-z]", value):
            raise ValueError("Password must contain a lowercase letter")
        if not re.search(r"\d", value):
            raise ValueError("Password must contain a number")
        if not re.search(r"[^\w\s]", value):
            raise ValueError("Password must contain a special character")
        
        
        return value
    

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