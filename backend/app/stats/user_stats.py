from collections import defaultdict

from fastapi import Depends
from typing import List
from sqlalchemy import case, func
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.utils.dependancies import get_current_user
from app.models.models import Fixture, Prediction, Team, User


class UserStats():
    """
    Utility class with functions for calculating and returning
    various statistics about user performance in 
    predictions.
    """

    def __init__(self, 
                user: User | None,  
                db: Session = Depends(get_db)) -> None:
        if user is None:
            return 
        
        self.db = db
        self.user: User = user
        self.predictions = self.db.query(Prediction).filter(Prediction.user_id == self.user.id).all()
        self.correct_result_pred = self.db.query(
            Prediction.is_correct_result).filter(
                (Prediction.user_id == self.user.id) & 
                (Prediction.is_correct_result.is_(True)) # UPDATING check to True as PostGres uses real BOOLEAN datatypes instead of INTEGERs.
                ).all()
        self.correct_score_pred = self.db.query(
            Prediction.is_correct_result).filter(
                (Prediction.user_id == self.user.id) & 
                (Prediction.is_correct_score.is_(True))).all()

    def _ordered_predictions(self):
        """
        Returns predictions joined with Fixture, ordered by kickoff_date.
        Only submitted predictions with a determined result are relevant.
        """
        return (
            self.db.query(Prediction)
            .join(Fixture, Prediction.fixture_id == Fixture.id)
            .filter(Prediction.user_id == self.user.id)
            .filter(Prediction.is_submitted == True)
            .order_by(Fixture.kickoff_date.asc())
            .all()
        )
    
    def _points_expr(self):
        """
        Returns a SQL CASE expression:
        5 points if is_correct_score, else 3 if is_correct_result, else 0.

        """
        return case(
            (Prediction.is_correct_score == True, 5),
            (Prediction.is_correct_result == True, 3),
            else_=0
        )
    
    def avg_pts_per_game(self):
        if len(self.predictions) == 0:
            return 0
        return float((self.user.points) / len(self.predictions)) # type: ignore 

    def avg_accuracy(self):
        if len(self.predictions) == 0:
            return 0
        return (len(self.correct_score_pred) / len(self.predictions)) * 100
    
    def longest_streak(self):
        predictions = self._ordered_predictions()

        max_streak = 0
        current = 0

        for prediction in predictions:
            if prediction.is_correct_result:
                current += 1
                max_streak = max(max_streak, current)
            else:
                current = 0

        return max_streak

    def current_streak(self):
        predictions = self._ordered_predictions()

        streak = 0
        for prediction in reversed(predictions):
            if prediction.is_correct_result:
                streak += 1
            else:
                break

        return streak
    
    def _weekly_points(self):
        """
        Returns a list of (matchweek, total_points) tuples.
        Matchweeks with zero predictions are excluded — see caveat below.
        """
        points = self._points_expr()

        results = (
            self.db.query(
                Fixture.matchweek,
                func.sum(points).label("total_points")
            )
            .join(Fixture, Prediction.fixture_id == Fixture.id)
            .filter(Prediction.user_id == self.user.id)
            .filter(Prediction.is_submitted == True)
            .group_by(Fixture.matchweek)
            .all()
        )
        return results

    def best_week(self) -> int | None:
        weekly_points = self._weekly_points()
        if not weekly_points:
            return None
        best_row = max(weekly_points, key=lambda row: row.total_points)
        return best_row.matchweek

    def worst_week(self) -> int | None: 
        weekly_points = self._weekly_points()
        if not weekly_points:
            return None
        worst_row = min(weekly_points, key=lambda row: row.total_points)
        return worst_row.matchweek

    def _team_points(self):
        """
        Returns {team_id: {"points": int, "count": int}} aggregating
        points from predictions where the team was either home or away.
        """
        points = self._points_expr()

        home_rows = (
            self.db.query(
                Fixture.home_team_id.label("team_id"),
                func.sum(points).label("points"),
                func.count(Prediction.id).label("count")
            )
            .join(Fixture, Prediction.fixture_id == Fixture.id)
            .filter(Prediction.user_id == self.user.id)
            .filter(Prediction.is_submitted == True)
            .group_by(Fixture.home_team_id)
            .all()
        )

        away_rows = (
            self.db.query(
                Fixture.away_team_id.label("team_id"),
                func.sum(points).label("points"),
                func.count(Prediction.id).label("count")
            )
            .join(Fixture, Prediction.fixture_id == Fixture.id)
            .filter(Prediction.user_id == self.user.id)
            .filter(Prediction.is_submitted == True)
            .group_by(Fixture.away_team_id)
            .all()
        )

        merged = defaultdict(lambda: {"points": 0, "count": 0})
        for row in home_rows:
            merged[row.team_id]["points"] += row.points
            merged[row.team_id]["count"] += row.count
        for row in away_rows:
            merged[row.team_id]["points"] += row.points
            merged[row.team_id]["count"] += row.count

        return merged

    def best_team(self) -> Team | None: 
        stats = self._team_points()
        if not stats:
            return None
        team_id = max(stats, key=lambda t: stats[t]["points"])
        return self.db.query(Team).filter(Team.id == team_id).first()

    def worst_team(self) -> Team | None:
        stats = self._team_points()
        if not stats:
            return None
        team_id = min(stats, key=lambda t: stats[t]["points"])
        return self.db.query(Team).filter(Team.id == team_id).first()
