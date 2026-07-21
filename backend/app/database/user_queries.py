from sqlalchemy.orm import Session
from app.models.models import User, Prediction
from app.utils.security import hash_password

from app.data_validation.prediction_val import PredictionCreate
from app.data_validation.user_val import UserCreate

def create_user(db: Session, user_data: UserCreate):
    hashed_pw = hash_password(user_data.password)

    db_user = User(
        email = user_data.email,
        name = user_data.name,
        hashed_password = hashed_pw,
        username = user_data.username,
        country_code = user_data.country_code
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()

def get_user_by_username(db: Session, username: str):
    return db.query(User).filter(User.username == username).first()

def create_user_prediction(db: Session, prediction_data: PredictionCreate, user_id):
    prediction = Prediction(
        fixture_id = prediction_data.fixture_id,
        user_id=user_id,
        home_score_prediction=prediction_data.home_score_prediction,
        away_score_prediction=prediction_data.away_score_prediction,
        is_submitted = True
    )

    db.add(prediction)
    db.commit()
    db.refresh(prediction)
    return prediction