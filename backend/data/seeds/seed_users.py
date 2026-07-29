import sys
import os

from sqlalchemy.orm import Session

sys.path.append(
    os.path.dirname(
        os.path.dirname(
            os.path.dirname(os.path.abspath(__file__))
        )
    )
)

from app.database.database import SessionLocal
from app.utils.security import hash_password
from app.models.models import User

# Strictly for local database use
def seed_users():
    db: Session = SessionLocal()

    users_to_insert = []
    hashed_pw = hash_password("Roman1234!")

    for i in range(500):

        user = User(
            email = f'test{i}@example.com',
            username = f'test{i}User',
            name=f'Test User {i}',
            country_code='GB',
            hashed_password = hashed_pw
        )

        users_to_insert.append(user)

    if users_to_insert:
        db.bulk_save_objects(users_to_insert)
        db.commit()
        print(f"✅ Successfully seeded {len(users_to_insert)} countries!")
    else:
        print("ℹ️ No new users needed to be added.")


if __name__ == "__main__":
    seed_users()