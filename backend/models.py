from sqlalchemy import Integer, String, ForeignKey
from sqlalchemy.orm import DeclarativeBase, Mapped, relationship, mapped_column
from typing import List, Optional

from database import Base

"""
File is for Strictly defining SCLAlchemy ORM models.
Defines structure and the schema of the database
"""

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(50))
    username: Mapped[Optional[str]] = mapped_column(String(30))
    name: Mapped[str] = mapped_column(String(30))
    points: Mapped[Optional[int]] = mapped_column(Integer, server_default="0")
    
    hashed_password: Mapped[str] = mapped_column(String(255), unique=True, index=True)

    predictions: Mapped[Optional[List["Prediction"]]] = relationship(back_populates="user")


class Fixture(Base):
    __tablename__ = "fixtures"

    id: Mapped[int] = mapped_column(primary_key=True)
    home_team_id: Mapped[int] = mapped_column(ForeignKey("teams.id"))
    away_team_id: Mapped[int] = mapped_column(ForeignKey("teams.id"))

    # 2. Scores (Optional because the match might not have been played yet)
    home_score: Mapped[Optional[int]] = mapped_column(default=None)
    away_score: Mapped[Optional[int]] = mapped_column(default=None)

    matchweek: Mapped[Optional[int]] = mapped_column(default=None)

    home_team: Mapped["Team"] = relationship("Team", foreign_keys=[home_team_id])
    away_team: Mapped["Team"] = relationship("Team", foreign_keys=[away_team_id])

class Team(Base):
    __tablename__ = "teams"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(30))
    logo_url: Mapped[Optional[str]] = mapped_column(default=None)

class Prediction(Base):
    __tablename__ = "predictions"

    id: Mapped[int] = mapped_column(primary_key=True)
    fixture_id: Mapped[int] = mapped_column(ForeignKey("fixtures.id"))
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    home_score_prediction: Mapped[Optional[int]] = mapped_column(default=None)
    away_score_prediction: Mapped[Optional[int]] = mapped_column(default=None)

    user: Mapped["User"] = relationship(back_populates="predictions")
    fixture: Mapped["Fixture"] = relationship()


