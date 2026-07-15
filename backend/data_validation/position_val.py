from pydantic import BaseModel

from data_validation.user_val import UserResponse

class UserPositionResponse(BaseModel):
    user_id: int
    position: int
    points: int
    scope: str