import sys
import os
from datetime import datetime
from sqlalchemy.orm import Session


from pathlib import Path
fixtures_path = Path(__file__).parent / "json_data" / "all_fixtures.json"



sys.path.append(
    os.path.dirname(
        os.path.dirname(
            os.path.dirname(os.path.abspath(__file__))
        )
    )
)

from app.database.database import SessionLocal
from app.models.models import Fixture, Team

import json

def seed_pl_fixtures():
    db: Session = SessionLocal()

    with fixtures_path.open() as f:
        fixtures_all = json.load(f)

    
    try:
        print("🌱 Starting fixture database seed...")
        
        # 1. Fetch all teams from the DB and map their exact names to their primary keys
        # This prevents running a query inside the loop 380 times (N+1 query problem)
        teams = db.query(Team).all()
        team_name_map = {team.name.strip(): team.id for team in teams}

        # Quick validation check: ensure teams are already seeded
        if not team_name_map:
            print("❌ Error: No teams found in database. Seed teams table first!")
            return

        fixtures_to_insert = []
        skipped_count = 0

        # 2. Loop through the raw fixture data
        for index, fixture in enumerate(fixtures_all):
            home_name = fixture["home_team"].strip()
            away_name = fixture["away_team"].strip()

            # Retrieve IDs from our internal memory dictionary lookup
            home_id = team_name_map.get(home_name)
            away_id = team_name_map.get(away_name)

            

            kickoff_date = datetime.fromisoformat(
                fixture["kickoff"].replace("Z", "+00:00")
            )
            location = fixture["location"]
            matcheek = fixture["matchweek"]

            if not home_id or not away_id:
                print(f"⚠️ Skipping fixture index {index}: Could not find IDs for {home_name} or {away_name}")
                skipped_count += 1
                continue

            # 3. (Optional but Safe) Check if this fixture combination already exists
            # to avoid duplicate entries if the script is run multiple times
            exists = db.query(Fixture).filter(
                Fixture.home_team_id == home_id,
                Fixture.away_team_id == away_id
            ).first()

            if exists:
                continue

            # 4. Construct the SQLAlchemy model instances
            fixture_obj = Fixture(
                home_team_id=home_id,
                away_team_id=away_id,
                matchweek=matcheek,
                kickoff_date=kickoff_date,
                location=location
                # home_score, away_score and winner remain default=None since they haven't played
            )
            fixtures_to_insert.append(fixture_obj)

        # 5. Bulk save everything to maximize performance
        if fixtures_to_insert:
            db.bulk_save_objects(fixtures_to_insert)
            db.commit()
            print(f"✅ Successfully seeded {len(fixtures_to_insert)} Premier League fixtures!")
        else:
            print("ℹ️ No new fixtures needed to be added.")

        if skipped_count > 0:
            print(f"⚠️ Completed with {skipped_count} skips due to unmatched team names.")

    except Exception as e:
        db.rollback()
        print(f"❌ Transaction rolled back due to error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_pl_fixtures()