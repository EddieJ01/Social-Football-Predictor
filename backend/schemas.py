from pydantic import BaseModel, ConfigDict, Field

class User(BaseModel):
    name: str = Field(min_length=1, max_length=30)

class Fixture(BaseModel):
    pass

class FixtureResponse(Fixture):
    model_config = ConfigDict(from_attributes=True)

    id: int
    date_posted: str