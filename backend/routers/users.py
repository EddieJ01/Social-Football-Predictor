from fastapi import APIRouter, Depends, status, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from schemas import UserCreate, UserResponse
from models import User
from security import verify_password, create_access_token
from database import get_db
from db_operations import get_user_by_email, create_user

router = APIRouter(prefix="/users", tags=['Users'])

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
        "token_type": "bearer"
    }

@router.get("/user/{user_email}", response_model=UserResponse)
def get_user(user_email: str, db: Session = Depends(get_db)):
    existing_user = get_user_by_email(db, email=user_email)
    if existing_user is None:
        raise HTTPException(
            status_code=404, 
            detail="Account Not Found"
        )
    
    # 2. Create and return the user
    return existing_user