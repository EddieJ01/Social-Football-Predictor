from fastapi import APIRouter


router = APIRouter(prefix="/api/leaderboard", tags=['Leaderboard'])
@router.get("/global")
def get_global_leaderboard():
    pass

@router.get("/national")
def get_global_leaderboard():
    pass

@router.get("/global/group/{group_id}")
def get_global_leaderboard(group_id: int):
    pass


