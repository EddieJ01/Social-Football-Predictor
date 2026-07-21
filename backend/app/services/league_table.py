from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.models.models import Fixture, Prediction, Team
from sqlalchemy.orm import joinedload

def update_league_table(teams: list[Team], db: Session) -> None:
    """
    Recalculates league table stats for every team based on
    all fixtures with recorded scores, then persists the
    updated values to the Team rows.
    """
    team_ids = [team.id for team in teams]

    played_fixtures = (
        db.query(Fixture)
        .filter(
            Fixture.home_score.isnot(None),
            Fixture.away_score.isnot(None),
            or_(Fixture.home_team_id.in_(team_ids), Fixture.away_team_id.in_(team_ids)),
        )
        .all()
    )

    # Initialize a stats accumulator for every team, defaulting to zero
    stats: dict[int, dict[str, int]] = {
        team.id: {
            "played": 0, "won": 0, "drawn": 0, "lost": 0,
            "goals_for": 0, "goals_against": 0,
        }
        for team in teams
    }

    for fixture in played_fixtures:
        home_id, away_id = fixture.home_team_id, fixture.away_team_id
        home_score, away_score = fixture.home_score, fixture.away_score

        if home_id in stats:
            stats[home_id]["played"] += 1
            stats[home_id]["goals_for"] += home_score
            stats[home_id]["goals_against"] += away_score

        if away_id in stats:
            stats[away_id]["played"] += 1
            stats[away_id]["goals_for"] += away_score
            stats[away_id]["goals_against"] += home_score

        if home_score > away_score:
            if home_id in stats:
                stats[home_id]["won"] += 1
            if away_id in stats:
                stats[away_id]["lost"] += 1
        elif home_score < away_score:
            if away_id in stats:
                stats[away_id]["won"] += 1
            if home_id in stats:
                stats[home_id]["lost"] += 1
        else:
            if home_id in stats:
                stats[home_id]["drawn"] += 1
            if away_id in stats:
                stats[away_id]["drawn"] += 1

    # Apply accumulated stats to each team, then rank
    for team in teams:
        s = stats[team.id]
        team.played = s["played"]
        team.won = s["won"]
        team.drawn = s["drawn"]
        team.lost = s["lost"]
        team.goals_for = s["goals_for"]
        team.goals_against = s["goals_against"]
        team.goal_difference = s["goals_for"] - s["goals_against"]
        team.points = s["won"] * 3 + s["drawn"]

    # Standard league ranking: points desc, then goal difference desc, then goals_for desc
    teams.sort(key=lambda t: (-t.points, -t.goal_difference, -t.goals_for))
    for position, team in enumerate(teams, start=1):
        team.pos = position

    db.commit()




def calculate_predicted_table(user_id: int, teams: list[Team], db: Session) -> list[dict]:
    """
    Computes what the league table would look like if every one of
    this user's submitted predictions were the actual result.
    Read-only — never persisted, never mutates Team rows.
    """
    team_ids = [team.id for team in teams]

    predictions = (
        db.query(Prediction)
        .join(Fixture, Prediction.fixture_id == Fixture.id)
        .filter(
            Prediction.user_id == user_id,
            Prediction.home_score_prediction.isnot(None),
            Prediction.away_score_prediction.isnot(None),
            or_(Fixture.home_team_id.in_(team_ids), Fixture.away_team_id.in_(team_ids)),
        )
        .options(joinedload(Prediction.fixture))
        .all()
    )

    fixtures_data = [
        (p.fixture.home_team_id, p.fixture.away_team_id,
         p.home_score_prediction, p.away_score_prediction)
        for p in predictions
    ]

    stats = _accumulate_team_stats(fixtures_data, team_ids)

    table = []
    for team in teams:
        s = stats[team.id]
        table.append({
            "id": team.id,
            "name": team.name,
            "logo_url": team.logo_url,
            "played": s["played"],
            "won": s["won"],
            "drawn": s["drawn"],
            "lost": s["lost"],
            "goals_for": s["goals_for"],
            "goals_against": s["goals_against"],
            "goal_difference": s["goals_for"] - s["goals_against"],
            "points": s["won"] * 3 + s["drawn"],
        })

    table.sort(key=lambda r: (-r["points"], -r["goal_difference"], -r["goals_for"]))
    for position, row in enumerate(table, start=1):
        row["pos"] = position

    return table

def _accumulate_team_stats(
    fixtures_data: list[tuple[int, int, int, int]],  # (home_id, away_id, home_score, away_score)
    team_ids: list[int],
) -> dict[int, dict]:
    stats = {
        tid: {"played": 0, "won": 0, "drawn": 0, "lost": 0, "goals_for": 0, "goals_against": 0}
        for tid in team_ids
    }

    for home_id, away_id, home_score, away_score in fixtures_data:
        if home_id in stats:
            stats[home_id]["played"] += 1
            stats[home_id]["goals_for"] += home_score
            stats[home_id]["goals_against"] += away_score
        if away_id in stats:
            stats[away_id]["played"] += 1
            stats[away_id]["goals_for"] += away_score
            stats[away_id]["goals_against"] += home_score

        if home_score > away_score:
            if home_id in stats: stats[home_id]["won"] += 1
            if away_id in stats: stats[away_id]["lost"] += 1
        elif home_score < away_score:
            if away_id in stats: stats[away_id]["won"] += 1
            if home_id in stats: stats[home_id]["lost"] += 1
        else:
            if home_id in stats: stats[home_id]["drawn"] += 1
            if away_id in stats: stats[away_id]["drawn"] += 1

    return stats


