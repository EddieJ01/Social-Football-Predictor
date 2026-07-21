from datetime import datetime, timedelta
import secrets
import hashlib
from app.services.email_service import send_reset_email
from app.utils.security import hash_password
from typing import List

from fastapi import APIRouter, Depends, status, HTTPException
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from sqlalchemy.orm import Session
import jwt

from app.models.models import PasswordResetToken, User
from app.utils.security import verify_password, create_access_token, SECRET_KEY, ALGORITHM
from app.database.database import get_db
from app.database.user_queries import get_user_by_email, create_user, get_user_by_username

from app.data_validation.user_val import ForgotPasswordRequest, ResetPasswordRequest, UserCreate, UserResponse

router = APIRouter(prefix="/api/users", tags=['Users'])


oauth2_scheme = OAuth2PasswordBearer(tokenUrl="users/token")

@router.post(
    "/", 
    response_model=UserResponse, 
    status_code=status.HTTP_201_CREATED)
def register_new_user(user: UserCreate, db: Session = Depends(get_db)):
    """Register a new user account.

    Creates a new user account after ensuring the supplied email address does not already exist.
    This endpoint returns the newly created user profile.

    Args:
        user: The user payload containing the account registration details.
        db: Database session used to create the user.

    Returns:
        UserResponse: The newly registered user.

    Raises:
        HTTPException: 400 if an account with the supplied email already exists.
    """
    # 1. Check if user already exists
    existing_user = get_user_by_email(db, email=user.email)
    if existing_user:
        raise HTTPException(
            status_code=400, 
            detail="An account with this email already exists."
        )
    
    existing_username = get_user_by_username(db, username=user.username)
    if existing_username:
        raise HTTPException(
            status_code=400,
            detail="Username already taken"
        )
    
    # 2. Create and return the user
    return create_user(db=db, user_data=user)

@router.post("/token")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    """Authenticate a user and return an access token.

    Validates the supplied credentials and, if correct, issues a JWT access token
    for the authenticated user.

    Args:
        form_data: The OAuth2 form containing the email/username and password.
        db: Database session used to retrieve the user.

    Returns:
        dict: A token response containing the access token, token type, and user payload.

    Raises:
        HTTPException: 401 if the email or password is incorrect.
    """
    user = db.query(User).filter(User.email == form_data.username).first()

    # 2. Check user existence and password validity
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # 3. Create the JWT payload (typically just store the user's primary key/ID)
    access_token = create_access_token(data={"sub": str(user.id)})

    # 4. Return OAuth2 compliant token response dictionary
    return {
        "access_token": access_token, 
        "token_type": "bearer",
        "user": user
    }

@router.get("/me", response_model=UserResponse)
# This tells FastAPI where to redirect the Swagger UI authorization padlock button
def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    """Get the authenticated user from a bearer token.

    Decodes the JWT access token provided in the Authorization header and returns
    the matching user record from the database.

    Args:
        token: The bearer token used to authenticate the request.
        db: Database session used to query the user.

    Returns:
        User: The authenticated user associated with the token.

    Raises:
        HTTPException: 401 if the token is missing, invalid, or references a non-existent user.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    try:
        # Decode the token
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except jwt.PyJWTError:
        raise credentials_exception
        
    # Fetch the user from database
    user = db.query(User).filter(User.id == int(user_id)).first()
    if user is None:
        raise credentials_exception
        
    return user


@router.get("/all", response_model=List[UserResponse])
def get_all_users(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    """Get all registered users.

    Returns every user in the database for the authenticated request context.

    Args:
        token: The bearer token used to authenticate the request.
        db: Database session used to query users.

    Returns:
        List[UserResponse]: A list of all registered users.

    Raises:
        HTTPException: 401 if the provided token is invalid or missing.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        # Decode the token
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except jwt.PyJWTError:
        raise credentials_exception
        
    # Fetch the user from database
    users = db.query(User).all()
    if users is None:
        raise credentials_exception
        
    return users

@router.get("/{user_id}", response_model=UserResponse)
def get_user(user_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get a user by their ID.

    Retrieves a specific user profile for the supplied user ID. Access is
    currently not restricted beyond existence checks.

    Args:
        user_id: The ID of the user to retrieve.
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to query the user.

    Returns:
        UserResponse: The requested user profile.

    Raises:
        HTTPException: 404 if no user with the supplied ID exists.
    """
    exception = HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="User not found",
    )

    # TODO check if current_user has permission to view this user's profile
    # Fetch the user from database
    user = db.query(User).filter(User.id == int(user_id)).first()
    if user is None:
        raise exception
        
    return user

@router.post("/forgot-password")
def forgot_password(payload: ForgotPasswordRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()

    # Always return 200 regardless of whether user exists
    if user:
        raw_token = secrets.token_urlsafe(32)
        token_hash = hash_token(raw_token)
        db.add(PasswordResetToken(
            user_id=user.id,
            token_hash=token_hash,
            expires_at=datetime.utcnow() + timedelta(minutes=30)
        ))
        db.commit()
        send_reset_email(user.email, raw_token)

    return {"message": "If that email exists, a reset link has been sent."}


def hash_token(raw_token: str) -> str:
    return hashlib.sha256(raw_token.encode()).hexdigest()


@router.post("/reset-password")
def reset_password(payload: ResetPasswordRequest, db: Session = Depends(get_db)):
    token_hash = hash_token(payload.token)
    record = db.query(PasswordResetToken).filter(
        PasswordResetToken.token_hash == token_hash,
        PasswordResetToken.used == False,
        PasswordResetToken.expires_at > datetime.utcnow()
    ).first()

    if not record:
        raise HTTPException(status_code=400, detail="Invalid or expired token")

    user = db.query(User).filter(User.id == record.user_id).first()
    # if user is None:
    #     return {"message": "Password updated successfully"}
    
    user.hashed_password = hash_password(payload.new_password)
    record.used = True
    db.commit()

    return {"message": "Password updated successfully"}