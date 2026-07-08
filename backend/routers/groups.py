from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from database import get_db
from models import Group, User, GroupMembership
from dependancies import get_current_user, generate_invite_code

from data_validation.group_val import GroupCreate, GroupResponse, AddMember, RemoveMember
from data_validation.user_val import UserResponse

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
        owner_id = current_user.id,
    )

    
    db.add(group)
    db.flush() # assigns a group.id without committing

    initial_members = group_data.initial_members
    member_ids = {member.user_id for member in initial_members} | {current_user.id}
    for member_id in member_ids:
        membership = GroupMembership(
            user_id = member_id,
            group_id = group.id
        )
        db.add(membership)

    db.commit()
    db.refresh(group)
    return group

@router.get("/me", response_model=List[GroupResponse])
def get_current_user_groups(current_user: User = Depends(get_current_user),
                db: Session = Depends(get_db)):
    
    groups = db.query(Group).join(
    GroupMembership, GroupMembership.group_id == Group.id
    ).filter(
        GroupMembership.user_id == current_user.id
    ).options(
        joinedload(Group.creator),
        joinedload(Group.owner),
        joinedload(Group.memberships).joinedload(GroupMembership.user),
    ).all()

    print(groups)

    return groups

    

@router.get("/{group_id}", response_model=GroupResponse)
def get_group(group_id: int,
              current_user: User = Depends(get_current_user),
              db: Session = Depends(get_db)):

    group: Group | None = db.query(Group).filter(Group.id == group_id).first()

    if not group:
        raise HTTPException(status_code=404, detail="Group not found")

    members = db.query(User).join(
        GroupMembership, GroupMembership.user_id == User.id
    ).filter(
        GroupMembership.group_id == group_id
    ).all()

    member_ids = {m.id for m in members}
    if current_user.id not in member_ids:
        raise HTTPException(status_code=403, detail="Not a member of this group")

    return GroupResponse(
        id=group.id,
        name=group.name,
        description=group.description,
        creator=UserResponse.model_validate(group.creator),
        owner=UserResponse.model_validate(group.owner),
        members=[UserResponse.model_validate(m) for m in members],
    )


@router.post("/{id}/join", response_model=AddMember)
def add_member(add_member_data: AddMember, 
               group_id: int, 
               db: Session = Depends(get_db),
               current_user: User = Depends(get_current_user)):
    
    group = db.query(Group).filter(Group.id == group_id).first()
    
    # Check if user being added already exists in the group
    new_member_id = add_member_data.user_id
    membership = db.query(GroupMembership).filter(
                        GroupMembership.user_id == new_member_id).first()
    
    if membership:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Member already in group")

    if group is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")

    if group.owner_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the group owner can add members")


    membership = GroupMembership(
        user_id = add_member_data.user_id,
        group_id = group_id
    )
    db.add(membership)
    db.commit()
    db.refresh(membership)
    return membership



@router.delete("/{id}/leave", response_model=RemoveMember)
def remove_member(remove_member_data: RemoveMember,
                group_id: int,
                db: Session = Depends(get_db),
                current_user: User = Depends(get_current_user)):
    
    group = db.query(Group).filter(Group.id == group_id).first()

    if group is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")

    if group.owner_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the group owner can add members")

    
    member = db.query(GroupMembership).filter(
                        GroupMembership.user_id == remove_member_data.user_id).first()
    
    if member is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Member not found in group")


    db.delete(member)
    db.commit()
    return member

@router.patch("/{id}/invite_code", response_model=GroupResponse)
def update_invite_code(group_id: int,
                db: Session = Depends(get_db),
                current_user: User = Depends(get_current_user)):
    
    group = db.query(Group).filter(Group.id == group_id).first()

    if group is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")

    if group.owner_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the owner can update this group")

    group.invite_code = generate_invite_code()
    db.commit()
    db.refresh(group)
    return group