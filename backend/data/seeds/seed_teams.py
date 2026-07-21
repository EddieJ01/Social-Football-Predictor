import sys
import os
import json
from sqlalchemy.orm import Session

from pathlib import Path

json_path = Path(__file__).parent / "json_data" / "all_teams.json"


sys.path.append(
    os.path.dirname(
        os.path.dirname(
            os.path.dirname(os.path.abspath(__file__))
        )
    )
)

from app.models.models import Team
from app.database.database import SessionLocal


def seed_teams():
    db: Session = SessionLocal()

    teams_to_insert = []

    with json_path.open() as t:
        teams_all = json.load(t)

    
    
    try: 
        for index, team in enumerate(teams_all):
            name = team["name"]
            logo_url = team["logo_url"]


            team = Team(
                name=name, 
                logo_url=logo_url
            )

            teams_to_insert.append(team)

            exists = db.query(Team).filter(
                Team.name == name,
            ).first()

            if exists:
                continue

        if teams_to_insert: 
            db.bulk_save_objects(teams_to_insert)
            db.commit()
            print(f"✅ Successfully seeded {len(teams_to_insert)} Premier League Teams!")
        else:
            print("ℹ️ No new teams needed to be added.")

    except Exception as e:
        db.rollback()
        print(f"❌ Transaction rolled back due to error: {e}")
    finally:
        db.close()



if __name__ == "__main__":
    seed_teams()