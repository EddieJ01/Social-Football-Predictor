from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from database import get_db
from models import Group, User
from dependancies import get_current_user, generate_invite_code
from schemas import GroupCreate, GroupResponse

router = APIRouter(prefix="/api/groups", tags=['Groups'])
@router.post("/", response_model= GroupResponse, 
             status_code=status.HTTP_201_CREATED)
def create_group(group_data: GroupCreate, 
                 current_user: User = Depends(get_current_user),
                 db: Session = Depends(get_db)):
    
    group = Group(
        name = group_data.name,
        description = group_data.description,
        invite_code = generate_invite_code(),
        creator_id = current_user.id, 
        owner_id = current_user.id
    )

    db.add(group)
    db.commit()
    db.refresh(group)
    return group

@router.get("/")
def get_groups():
    pass

@router.get("/{id}")
def get_group(id: int):
    pass

@router.post("/{id}/join")
def add_member(id: int):
    pass

@router.delete("/{id}/leave")
def remove_member(id: int):
    pass

@router.put("/{id}/invite_code")
def update_invite_code(id: int):
    pass