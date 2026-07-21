from typing import List

from pydantic import BaseModel, ConfigDict

from app.data_validation.user_val import UserResponse


class GroupCreate(BaseModel):
    name: str
    description: str
    initial_members: List[AddMember]
    

class GroupResponse(BaseModel):
    id: int
    name: str
    description: str
    creator: UserResponse
    owner: UserResponse
    members: List[UserResponse]
    invite_code: str

    model_config = ConfigDict(from_attributes=True)


class AddMember(BaseModel):
    user_id: int

class RemoveMember(BaseModel):
    user_id: int

class JoinGroupRequest(BaseModel):
    invite_code: str
