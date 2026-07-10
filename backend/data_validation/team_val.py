
from pydantic import BaseModel, ConfigDict
from typing import Optional

class TeamCreate(BaseModel):
    name: str

class TeamResponse(BaseModel):
    id: int
    name: str
    logo_url: Optional[str]

    

    model_config = ConfigDict(from_attributes=True)
