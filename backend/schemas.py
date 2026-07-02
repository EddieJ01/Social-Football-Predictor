from pydantic import BaseModel, ConfigDict, Field

class User(BaseModel):
    name: str = Field(min_length=1, max_length=30)

class Fixture(BaseModel):
    pass

class FixtureResponse(Fixture):
    model_config = ConfigDict(from_attributes=True)

    id: int
    date_posted: str

class TeamCreate(BaseModel):
    name: str

class TeamResponse(BaseModel):
    id: int
    name: str

    class config: 
        from_attributes = True # Tells pydantic to read SQLAlchemy ORM objects