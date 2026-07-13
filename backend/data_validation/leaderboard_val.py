from pydantic import BaseModel

from data_validation.stats_val import UserStatsResponse
from data_validation.user_val import UserResponse

class LeaderboardResponse(BaseModel):
    user: UserResponse
    user_stats: UserStatsResponse

