import pycountry
from sqlalchemy.orm import Session
import sys
import os

sys.path.append(
    os.path.dirname(
        os.path.dirname(
            os.path.dirname(os.path.abspath(__file__))
        )
    )
)

from app.database.database import SessionLocal
from app.models.models import Country

countries = pycountry.countries

def seed_countries():
    db: Session = SessionLocal()

    countries_to_insert = []


    for country in countries:

        country_obj = Country(
            code = country.alpha_2,
            name = country.name,
            flag_url = None
        )

        countries_to_insert.append(country_obj)
    
    if countries_to_insert:
        db.bulk_save_objects(countries_to_insert)
        db.commit()
        print(f"✅ Successfully seeded {len(countries_to_insert)} countries!")
    else:
        print("ℹ️ No new countries needed to be added.")




seed_countries()