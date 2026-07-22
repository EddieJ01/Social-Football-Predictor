from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker
from app.models.base import Base
from dotenv import load_dotenv
import os



if os.getenv("ENVIRONMENT") == "test":
    load_dotenv(".env.test")
else:
    load_dotenv(".env")

DATABASE_URL = (
    os.getenv("TEST_DATABASE_URL")
    if os.getenv("ENVIRONMENT") == "test"
    else os.getenv("DATABASE_URL")
)



# Railway provides DATABASE_URL in the form:
#   postgresql://...
#
# With SQLAlchemy, that defaults to the psycopg2 dialect. This project
# uses psycopg (v3), so we rewrite the URL to explicitly select the
# correct driver.
#
# Local development already uses "postgresql+psycopg://", so this only
# affects environments where the URL has been rewritten (by railway or other deployment tools).

# this overwrrites that so that sqlalchemy uses psycopg3 .
if DATABASE_URL and DATABASE_URL.startswith("postgresql://"):
    DATABASE_URL = DATABASE_URL.replace(
        "postgresql://",
        "postgresql+psycopg://",
        1,
    )


engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    with SessionLocal() as db: 
        yield db

def init_db():
    import backend.app.models.models as models
    Base.metadata.create_all(bind=engine)


if __name__ == "__main__":
    print("Creating database and setting up tables...")
    init_db()
    print("Database created successfully as 'test.db'")