from pydantic import BaseModel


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
