from sqlalchemy.orm import Session
from models import User
from schemas import UserCreate
from security import hash_password

def create_user(db: Session, user_data: UserCreate):
    hashed_pw = hash_password(user_data.password)

    db_user = User(
        email = user_data.email,
        name = user_data.name,
        hashed_password = hashed_pw
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()