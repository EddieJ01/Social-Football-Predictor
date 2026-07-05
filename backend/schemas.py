from typing import Optional

from pydantic import BaseModel, ConfigDict, Field, EmailStr

"""
Pydantic validation layer. Strictly only for verifying and validating json data.
"""

class UserCreate(BaseModel):
    email: EmailStr
    name: str = Field(min_length=1, max_length=30)
    password: str
    username: str =  Field(min_length=1, max_length=30)
    

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    username: str | None
    name: str
    points: int | None

    model_config = ConfigDict(from_attributes=True)


class FixtureResponse(BaseModel):

    id: int
    home_team: TeamResponse
    away_team: TeamResponse
    home_score: Optional[int] = None
    away_score: Optional[int] = None
    matchweek: Optional[int] = None

    model_config = ConfigDict(from_attributes=True)

class TeamCreate(BaseModel):
    name: str

class TeamResponse(BaseModel):
    id: int
    name: str
    logo_url: Optional[str]

    model_config = ConfigDict(from_attributes=True)


class PredictionCreate(BaseModel):
    fixture_id: int
    home_score_prediction: int
    away_score_prediction: int

# What your API returns back as a confirmation
class PredictionResponse(BaseModel):
    id: int
    fixture: FixtureResponse
    user_id: int
    home_score_prediction: int
    away_score_prediction: int

    model_config = {"from_attributes": True}

class GroupCreate(BaseModel):
    name: str
    description: str
    

class GroupResponse(BaseModel):
    name: str
    description: str
    creator_id: int
    owner_id: int


class AddMember(BaseModel):
    user_id: int

class RemoveMember(BaseModel):
    user_id: int
