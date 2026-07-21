from sqlalchemy import Integer, String, ForeignKey, UniqueConstraint, DateTime, Boolean
from sqlalchemy.orm import DeclarativeBase, Mapped, relationship, mapped_column
from typing import List, Optional
from datetime import datetime

from app.database.database import Base

"""
File is for Strictly defining SCLAlchemy ORM models.
Defines structure and the schema of the database
"""

from sqlalchemy import Boolean, DateTime, func

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)

    email: Mapped[str] = mapped_column(
        String(255),
        unique=True,
        index=True,
        nullable=False,
    )

    username: Mapped[Optional[str]] = mapped_column(
        String(30),
        unique=True,
    )

    name: Mapped[str] = mapped_column(String(30))

    points: Mapped[int] = mapped_column(
        Integer,
        server_default="0",
        nullable=False,
    )

    country_code: Mapped[str] = mapped_column(
        String(2),
        ForeignKey("countries.code"),
    )

    hashed_password: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    # email_verified: Mapped[bool] = mapped_column(
    #     Boolean,
    #     default=False,
    #     nullable=False,
    # )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    group_memberships: Mapped[List["GroupMembership"]] = relationship(back_populates="user")
    predictions: Mapped[List["Prediction"]] = relationship(back_populates="user")
    country: Mapped["Country"] = relationship()
    

class Fixture(Base):
    __tablename__ = "fixtures"

    id: Mapped[int] = mapped_column(primary_key=True)
    home_team_id: Mapped[int] = mapped_column(ForeignKey("teams.id"))
    away_team_id: Mapped[int] = mapped_column(ForeignKey("teams.id"))

    # 2. Scores (Optional because the match might not have been played yet)
    home_score: Mapped[Optional[int]] = mapped_column(default=None)
    away_score: Mapped[Optional[int]] = mapped_column(default=None)

    matchweek: Mapped[Optional[int]] = mapped_column(default=None)
    kickoff_date: Mapped[Optional[datetime]] = mapped_column(DateTime)

    location: Mapped[Optional[str]] = mapped_column(default=None)

    winner_id: Mapped[Optional[int]] = mapped_column(ForeignKey("teams.id"))

    home_team: Mapped["Team"] = relationship("Team", foreign_keys=[home_team_id])
    away_team: Mapped["Team"] = relationship("Team", foreign_keys=[away_team_id])
    winner: Mapped["Team"] = relationship("Team", foreign_keys=[winner_id])

class Team(Base):
    __tablename__ = "teams"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(30))
    logo_url: Mapped[Optional[str]] = mapped_column(default=None)

    pos: Mapped[int] = mapped_column(default=1)
    played: Mapped[int] = mapped_column(default=0)
    won: Mapped[int] = mapped_column(default=0)
    drawn: Mapped[int] = mapped_column(default=0)
    lost: Mapped[int] = mapped_column(default=0)
    goals_for: Mapped[int] = mapped_column(default=0)
    goals_against: Mapped[int] = mapped_column(default=0)
    goal_difference: Mapped[int] = mapped_column(default=0)
    points: Mapped[int] = mapped_column(default=0)


class Prediction(Base):
    __tablename__ = "predictions"

    id: Mapped[int] = mapped_column(primary_key=True)
    fixture_id: Mapped[int] = mapped_column(ForeignKey("fixtures.id"))
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    home_score_prediction: Mapped[Optional[int]] = mapped_column(default=None)
    away_score_prediction: Mapped[Optional[int]] = mapped_column(default=None)

    is_correct_score: Mapped[Optional[bool]] = mapped_column(Boolean, default=False)
    is_correct_result: Mapped[Optional[bool]] = mapped_column(Boolean, default=False)

    is_submitted: Mapped[bool] = mapped_column(Boolean, default=False)
    user: Mapped["User"] = relationship(back_populates="predictions")
    fixture: Mapped["Fixture"] = relationship()

class Group(Base): 
    __tablename__ = "groups"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(30))
    description: Mapped[str]
    invite_code: Mapped[str] = mapped_column(unique=True, index=True)
    creator_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    owner_id: Mapped[int] = mapped_column(ForeignKey("users.id"))

    creator: Mapped["User"] = relationship(foreign_keys=[creator_id])
    owner: Mapped["User"] = relationship(foreign_keys=[owner_id])
    memberships: Mapped[list["GroupMembership"]] = relationship(back_populates="group")

    @property
    def members(self) -> list["User"]:
        return [m.user for m in self.memberships]


class GroupMembership(Base):
    __tablename__ = "group_memberships"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    group_id: Mapped[int] = mapped_column(ForeignKey("groups.id"))
    

    user: Mapped["User"] = relationship(back_populates="group_memberships")
    group: Mapped["Group"] = relationship(back_populates="memberships")

    __table_args__ = (
        UniqueConstraint("user_id", "group_id", name="uq_user_group"),
    )


class Country(Base):
    __tablename__ = "countries"

    code: Mapped[str] = mapped_column(String(2), primary_key=True) # iso 3166 2-alpha code
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    flag_url: Mapped[str | None] = mapped_column(String(50))


class PasswordResetToken(Base):
    __tablename__ = "password_reset_tokens"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False)
    token_hash: Mapped[str] = mapped_column(String, unique=True, index=True, nullable=False)
    expires_at: Mapped[datetime] = mapped_column(DateTime, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    used: Mapped[bool] = mapped_column(Boolean, default=False)

    user: Mapped["User"] = relationship()


## COMMENTING OUT FOR NOW - USE THIS FOR FUTURE MIGRATION WHEN ADDING A EMAIL VERIFIED COLUMN AND VERIFCATION PROCESS IN APP IF NEEDED.
# class EmailVerificationToken(Base):
#     __tablename__ = "email_verification_tokens"

#     id: Mapped[int] = mapped_column(primary_key=True)

#     user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
#     token_hash: Mapped[str] = mapped_column(String(255), nullable=False)
#     expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
#     used_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
