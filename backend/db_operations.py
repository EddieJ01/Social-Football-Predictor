from sqlalchemy.orm import Session
from models import User, Prediction
from schemas import UserCreate, PredictionCreate
from security import hash_password

def create_user(db: Session, user_data: UserCreate):
    hashed_pw = hash_password(user_data.password)

    db_user = User(
        email = user_data.email,
        name = user_data.name,
        hashed_password = hashed_pw,
        username = user_data.username
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()

def create_user_prediction(db: Session, prediction_data: PredictionCreate, user_id):
    prediction = Prediction(
        fixture_id = prediction_data.fixture_id,
        user_id=user_id,
        home_score_prediction=prediction_data.home_score_prediction,
        away_score_prediction=prediction_data.away_score_prediction
    )

    db.add(prediction)
    db.commit()
    db.refresh(prediction)
    return prediction