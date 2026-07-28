from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app.database.database import get_db
from app.models.models import Group, User, GroupMembership
from app.utils.dependancies import get_current_user, generate_invite_code

from app.data_validation.group_val import GroupCreate, GroupResponse, AddMember, JoinGroupRequest, RemoveMember
from app.data_validation.user_val import UserResponse

import logging
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/groups", tags=['Groups'])


@router.post("/", response_model=GroupResponse,
             status_code=status.HTTP_201_CREATED)
def create_group(group_data: GroupCreate,
                 current_user: User = Depends(get_current_user),
                 db: Session = Depends(get_db)):
    """Create a new group for the authenticated user.

    Creates a group with a generated invite code and assigns the current user
    as both the creator and owner. Any initial members supplied in the request
    are also added to the new group.

    Args:
        group_data: The group payload containing the group's name, description,
            and any initial members to add.
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to create the group and memberships.

    Returns:
        GroupResponse: The newly created group.

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """
    group = Group(
        name=group_data.name,
        description=group_data.description,
        invite_code=generate_invite_code(),
        creator_id=current_user.id,
        owner_id=current_user.id,
    )

    db.add(group)
    db.flush()  # assigns a group.id without committing

    initial_members = group_data.initial_members
    member_ids = {member.user_id for member in initial_members} | {current_user.id}
    for member_id in member_ids:
        membership = GroupMembership(
            user_id=member_id,
            group_id=group.id
        )
        db.add(membership)

    db.commit()
    db.refresh(group)
    return group


@router.get("/me", response_model=List[GroupResponse])
def get_current_user_groups(current_user: User = Depends(get_current_user),
                            db: Session = Depends(get_db)):
    """Get all groups for the authenticated user.

    Returns every group that the current user belongs to, including related
    creator, owner, and membership information.

    Args:
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to query groups.

    Returns:
        List[GroupResponse]: A list of groups for the authenticated user.

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """
    groups = db.query(Group).join(
        GroupMembership, GroupMembership.group_id == Group.id
    ).filter(
        GroupMembership.user_id == current_user.id
    ).options(
        joinedload(Group.creator),
        joinedload(Group.owner),
        joinedload(Group.memberships).joinedload(GroupMembership.user),
    ).all()

    return groups


@router.get("/{group_id}", response_model=GroupResponse)
def get_group(group_id: int,
              current_user: User = Depends(get_current_user),
              db: Session = Depends(get_db)):
    """Get a specific group by its ID.

    Retrieves a group and its members for the specified group ID. Access is
    restricted to users who are members of the group.

    Args:
        group_id: The ID of the group to retrieve.
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to query the group.

    Returns:
        GroupResponse: The requested group with its members.

    Raises:
        HTTPException: 404 if the group does not exist.
        HTTPException: 403 if the current user is not a member of the group.
        HTTPException: 401 if the user is not authenticated.
    """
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
        invite_code=group.invite_code
    )




@router.post("/join", response_model=GroupResponse)
def join_group(join_request: JoinGroupRequest,
               db: Session = Depends(get_db),
               current_user: User = Depends(get_current_user)):
    """Add a member to an existing group.

    Adds a user to the specified group. Only the group owner can perform this
    action, and duplicate memberships are rejected.

    Args:
        add_member_data: The payload containing the ID of the user to add.
        group_id: The ID of the group to which the user should be added.
        db: Database session used to add the membership.
        current_user: The currently authenticated user, resolved via dependency injection.

    Returns:
        AddMember: The created group membership record.

    Raises:
        HTTPException: 403 if the current user is not the group owner or the member already exists.
        HTTPException: 404 if the group does not exist.
        HTTPException: 401 if the user is not authenticated.
    """
    group = db.query(Group).filter(Group.invite_code == join_request.invite_code).first()

    if group is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Wrong invite code")
    
    # Check if user being added already exists in the group
    membership = db.query(GroupMembership).filter(
        GroupMembership.user_id == current_user.id, 
        GroupMembership.group_id == group.id).first()
    
    # check invite code matches the group invite code

    if membership:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Member already in group")

    


    membership = GroupMembership(
        user_id=current_user.id,
        group_id=group.id
    )
    db.add(membership)
    db.commit()
    db.refresh(membership)

    response = GroupResponse(
        id=group.id,
        name = group.name,
        description=group.description,
        creator=group.creator,
        owner=group.owner,
        members=group.members,
        invite_code=group.invite_code
    )
    return response


@router.delete("/{id}/leave", response_model=RemoveMember)
def remove_member(remove_member_data: RemoveMember,
                  group_id: int,
                  db: Session = Depends(get_db),
                  current_user: User = Depends(get_current_user)):
    """Remove a member from an existing group.

    Removes a specified user from the given group. 
    
    This route is called in 2 specific contexts
        - A member of the group willingly leaves the group
        - The owner of the group removes a member

    This route handles both.
    
    Args:
        remove_member_data: The payload containing the ID of the user to remove.
        group_id: The ID of the group from which the user should be removed.
        db: Database session used to remove the membership.
        current_user: The currently authenticated user, resolved via dependency injection.

    Returns:
        RemoveMember: The removed group membership record.

    Raises:
        HTTPException: 403 if the current user is not the group owner.
        HTTPException: 404 if the group or membership does not exist.
        HTTPException: 401 if the user is not authenticated.
    """

    # this flag is false if the owner of the group is removing the member
    # the flag is true if this route is called in teh context that the current user is 
    # choosing to leave the group
    leave_group = False

    logger.info(remove_member_data)

    member = db.query(GroupMembership).filter(
        GroupMembership.user_id == remove_member_data.user_id).first()

    if member is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Member not found in group")

    group = db.query(Group).filter(Group.id == group_id).first()

    if group is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")


    logger.info(f'Member ID: {member.id}')
    logger.info(f'current user ID: {current_user.id}')
    

    if remove_member_data.user_id == current_user.id:
        leave_group = True

    if leave_group:
        db.delete(member)
        db.commit()
        return member
    else: 
        if group.owner_id != current_user.id:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the group owner can remove members")

        db.delete(member)
        db.commit()
        return member



@router.delete("/delete/{id}", status_code=status.HTTP_200_OK)
def delete_group(group_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    """
    Deletes a group from the database.

    Only the owner of the group can delete the group.
    
    Args:
        group_id: The ID of the group whose invite code should be updated.
        db: Database session used to update the group.
        current_user: The currently authenticated user, resolved via dependency injection.

    Returns:
        GroupResponse: The updated group with its new invite code.

    Raises:
        HTTPException: 404 if the group does not exist.
        HTTPException: 401 if user is not authenticated or user is not the owner of the group.
    """


    # get group for deletion and check 
    group = db.query(Group).filter(Group.id == group_id).first()

    if group is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")

    if group.owner_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Only the owner can delete this group")

    # get all group memberships associated with group to be deleted
    group_memberships = db.query(GroupMembership).filter(GroupMembership.group_id == group_id).all()

    for membership in group_memberships:
        db.delete(membership)
    db.delete(group)
    db.commit()
    return {"group_id": group.id}

@router.patch("/{id}/invite_code", response_model=GroupResponse)
def update_invite_code(group_id: int,
                       db: Session = Depends(get_db),
                       current_user: User = Depends(get_current_user)):
    """Update the invite code for a group.

    Generates a fresh invite code for the specified group. Only the group
    owner is allowed to change the invite code.

    Args:
        group_id: The ID of the group whose invite code should be updated.
        db: Database session used to update the group.
        current_user: The currently authenticated user, resolved via dependency injection.

    Returns:
        GroupResponse: The updated group with its new invite code.

    Raises:
        HTTPException: 404 if the group does not exist.
        HTTPException: 403 if the current user is not the group owner.
        HTTPException: 401 if the user is not authenticated.
    """
    group = db.query(Group).filter(Group.id == group_id).first()

    if group is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")

    if group.owner_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the owner can update this group")

    group.invite_code = generate_invite_code()
    db.commit()
    db.refresh(group)
    return group