from typing import List

from fastapi import APIRouter, Depends, status, HTTPException
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from sqlalchemy.orm import Session
import jwt

from models import User
from security import verify_password, create_access_token, SECRET_KEY, ALGORITHM
from database import get_db
from db_operations import get_user_by_email, create_user

from data_validation.user_val import UserCreate, UserResponse

router = APIRouter(prefix="/api/users", tags=['Users'])


oauth2_scheme = OAuth2PasswordBearer(tokenUrl="users/token")

@router.post(
    "/", 
    response_model=UserResponse, 
    status_code=status.HTTP_201_CREATED)
def register_new_user(user: UserCreate, db: Session = Depends(get_db)):
    # 1. Check if user already exists
    existing_user = get_user_by_email(db, email=user.email)
    if existing_user:
        raise HTTPException(
            status_code=400, 
            detail="An account with this email already exists."
        )
    
    # 2. Create and return the user
    return create_user(db=db, user_data=user)

@router.post("/token")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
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

@router.get("/{user_id}", response_model=UserResponse)
def get_user(user_id, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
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



@router.get("/all", response_model=List[UserResponse])
def get_all_users(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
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